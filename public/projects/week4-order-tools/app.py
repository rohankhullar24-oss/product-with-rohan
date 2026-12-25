"""
Week 4 build: give the Stride & Co. bot tools, with an approval step.
From PRD to Prototype: AI for Product Managers (productwithrohan.online/course)

Run it:
    pip install anthropic
    Set your API key (see start-here.txt in week 1), then:
    python app.py

The bot has two tools:
    get_order_status  reads an order. Safe, so it runs straight away.
    create_return     changes something. It only runs after YOU type "yes".

The approval check lives in this code, not in the prompt. That is the point
of the week: a prompt can be talked around, code can't.

Three fake orders are built in:
    SC-10482  Trail Runner UK 9, delivered 6 days ago   (can be returned)
    SC-10511  City Walk UK 7, in transit                 (not delivered yet)
    SC-10530  Court Classic UK 8, delivered 20 days ago  (past the 15-day window)
"""

import json
from datetime import date, timedelta

import anthropic

MODEL = "claude-opus-5-5"
RETURN_WINDOW_DAYS = 15
TODAY = date.today()

ORDERS = {
    "SC-10482": {"item": "Trail Runner, UK 9", "price": 3499, "paid_with": "UPI",
                 "status": "delivered", "delivered_on": TODAY - timedelta(days=6)},
    "SC-10511": {"item": "City Walk, UK 7", "price": 2799, "paid_with": "credit card",
                 "status": "in transit", "delivered_on": None},
    "SC-10530": {"item": "Court Classic, UK 8", "price": 2999, "paid_with": "debit card",
                 "status": "delivered", "delivered_on": TODAY - timedelta(days=20)},
}

SYSTEM_PROMPT = """You are the support assistant for Stride & Co., an online shoe store in India.
Returns: unworn shoes in the original box within 15 days of delivery.
Use the tools to look up orders and start returns. Keep answers short and friendly."""

# Your job: rewrite both descriptions. Say what each tool does, when to use it,
# what it needs, and what it must never be used for.
TOOLS = [
    {
        "name": "get_order_status",
        "description": "Gets an order.",
        "input_schema": {
            "type": "object",
            "properties": {"order_id": {"type": "string", "description": "Order ID, like SC-10482"}},
            "required": ["order_id"],
            "additionalProperties": False,
        },
        "strict": True,
    },
    {
        "name": "create_return",
        "description": "Makes a return.",
        "input_schema": {
            "type": "object",
            "properties": {
                "order_id": {"type": "string", "description": "Order ID, like SC-10482"},
                "reason": {"type": "string", "description": "The customer's reason, in a few words"},
            },
            "required": ["order_id", "reason"],
            "additionalProperties": False,
        },
        "strict": True,
    },
]


def get_order_status(order_id: str) -> dict:
    order = ORDERS.get(order_id.strip().upper())
    if not order:
        return {"error": f"No order found with ID {order_id}. Ask the customer to check it."}
    out = {"order_id": order_id.upper(), "item": order["item"], "status": order["status"]}
    if order["delivered_on"]:
        days = (TODAY - order["delivered_on"]).days
        out["delivered_days_ago"] = days
        out["can_return"] = days <= RETURN_WINDOW_DAYS
    else:
        out["can_return"] = False
    return out


def confirm_with_user(order_id: str, reason: str) -> bool:
    """The approval step. Your job: make this summary clear enough to say yes to.

    A good one names the item, the order, the refund amount, where the money
    goes, when it arrives and how to cancel.
    """
    order = ORDERS[order_id]
    print("\n--- Approval needed ---")
    print(f"Start a return for order {order_id} ({order['item']})? Reason: {reason}")
    return input("Type yes to approve: ").strip().lower() == "yes"


def create_return(order_id: str, reason: str) -> dict:
    status = get_order_status(order_id)
    if "error" in status:
        return status
    if not status["can_return"]:
        return {"error": "This order can't be returned: it isn't delivered yet or it's past 15 days."}
    order_id = order_id.strip().upper()
    if not confirm_with_user(order_id, reason):
        return {"result": "The customer declined. No return was created."}
    return {"result": "Return created", "return_id": "RTN-" + order_id[-4:], "pickup": "within 2 working days"}


def run_tool(name: str, args: dict) -> dict:
    if name == "get_order_status":
        return get_order_status(**args)
    if name == "create_return":
        return create_return(**args)
    return {"error": f"Unknown tool {name}"}


def main() -> None:
    client = anthropic.Anthropic()
    history: list = []
    print("Stride & Co. order bot. Try: 'Where is SC-10511?' or 'I want to return SC-10482'.")
    print("Type 'quit' to stop.\n")

    while True:
        question = input("You: ").strip()
        if question.lower() in {"quit", "exit"}:
            break
        if not question:
            continue
        history.append({"role": "user", "content": question})

        # Keep calling the model until it stops asking for tools.
        while True:
            response = client.beta.messages.create(
                model=MODEL,
                max_tokens=4000,
                system=SYSTEM_PROMPT,
                tools=TOOLS,
                messages=history,
                output_config={"effort": "low"},
                # If the model declines a request, the API retries it on a suitable model.
                betas=["server-side-fallback-2026-07-01"],
                fallbacks="default",
            )
            history.append({"role": "assistant", "content": response.content})

            if response.stop_reason == "refusal":
                print("\nBot: Sorry, I can't help with that one.\n")
                break
            if response.stop_reason != "tool_use":
                answer = "".join(b.text for b in response.content if b.type == "text")
                print(f"\nBot: {answer}\n")
                break

            results = []
            for block in response.content:
                if block.type == "tool_use":
                    print(f"  [tool: {block.name} {json.dumps(block.input)}]")
                    output = run_tool(block.name, block.input)
                    results.append({"type": "tool_result", "tool_use_id": block.id,
                                    "content": json.dumps(output)})
            history.append({"role": "user", "content": results})


if __name__ == "__main__":
    main()
