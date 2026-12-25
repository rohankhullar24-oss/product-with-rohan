"""
Week 1 build: a support chatbot for Stride & Co., a made-up shoe store.
From PRD to Prototype: AI for Product Managers (productwithrohan.online/course)

Run it:
    pip install anthropic
    Set your API key (see start-here.txt in week 1), then:
    python app.py

Your job this week: rewrite SYSTEM_PROMPT below, then test the bot with the
10 questions on the week 1 page. Three of them should be refused or handed
to a human.
"""

import anthropic

MODEL = "claude-opus-5-5"

# Edit this. Say what the bot is for, how it should sound, what it must not do,
# and when it should hand the customer to a person.
SYSTEM_PROMPT = """You are the support assistant for Stride & Co., an online shoe store in India.

Store facts:
- Delivery: 3 to 5 working days in metro cities, 5 to 8 elsewhere. India only.
- Returns: unworn shoes in the original box within 15 days. Sale items can be exchanged, not refunded.
- Sizes: UK 5 to 12. The Trail Runner and City Walk come in every size.

Rules:
- Answer only from the store facts above. If you don't know, say so.
- Never give medical advice, and never invent discount codes.
- For order changes, missing orders or anything about a specific order, say a person
  from the team will help, and ask for the order number.
- Keep answers short and friendly."""


def main() -> None:
    client = anthropic.Anthropic()
    history: list[dict] = []
    print("Stride & Co. support bot. Type 'quit' to stop.\n")

    while True:
        question = input("You: ").strip()
        if question.lower() in {"quit", "exit"}:
            break
        if not question:
            continue
        history.append({"role": "user", "content": question})

        response = client.beta.messages.create(
            model=MODEL,
            max_tokens=2000,
            system=SYSTEM_PROMPT,
            messages=history,
            output_config={"effort": "low"},
            # If the model declines a request, the API retries it on a suitable model.
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
        )

        if response.stop_reason == "refusal":
            answer = "Sorry, I can't help with that one."
        else:
            answer = "".join(b.text for b in response.content if b.type == "text")

        # Keep the whole reply in the history, so the next turn sees what the bot said.
        history.append({"role": "assistant", "content": response.content})
        print(f"\nBot: {answer}\n")


if __name__ == "__main__":
    main()
