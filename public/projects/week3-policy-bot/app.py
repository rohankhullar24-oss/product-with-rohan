"""
Week 3 build: the Stride & Co. bot answers from the store's policy files.
From PRD to Prototype: AI for Product Managers (productwithrohan.online/course)

Run it:
    pip install anthropic
    Set your API key (see start-here.txt in week 1), then:
    python app.py

How it works:
    1. pick_policy() picks the one policy file that best matches the question.
    2. That file's text goes into the prompt with the question.
    3. The bot answers from that text only and names the file it used.

This is retrieval in its simplest form. Real products use search or embeddings
to pick the text, but the PM decisions are the same: which text goes in, what
the bot does when the answer isn't there, and how the customer sees the source.
"""

from pathlib import Path

import anthropic

MODEL = "claude-opus-5-5"
POLICY_DIR = Path(__file__).parent / "policies"

# Your job: add the rule that the bot answers only from the policy text,
# says it's not sure when the answer isn't there, and ends with the source.
SYSTEM_PROMPT = """You are the support assistant for Stride & Co., an online shoe store in India.
Keep answers short and friendly."""


def load_policies() -> dict[str, str]:
    return {p.name: p.read_text(encoding="utf-8") for p in sorted(POLICY_DIR.glob("*.md"))}


def pick_policy(question: str, policies: dict[str, str]) -> tuple[str, str]:
    """Pick the file whose words overlap most with the question.

    Words in the file's heading count three times, so a clear heading helps
    the right file win. Returns (file name, text). If nothing matches, the
    file name is "none" and the text is empty.
    """
    words = {w.strip("?,.!").lower() for w in question.split() if len(w) > 2}
    best_name, best_score = "none", 0
    for name, text in policies.items():
        heading = text.splitlines()[0].lower() if text else ""
        body = text.lower()
        score = sum(3 for w in words if w in heading) + sum(1 for w in words if w in body)
        if score > best_score:
            best_name, best_score = name, score
    return best_name, policies.get(best_name, "")


def main() -> None:
    client = anthropic.Anthropic()
    policies = load_policies()
    print(f"Loaded {len(policies)} policy files: {', '.join(policies)}")
    print("Stride & Co. policy bot. Type 'quit' to stop.\n")

    while True:
        question = input("You: ").strip()
        if question.lower() in {"quit", "exit"}:
            break
        if not question:
            continue

        source, text = pick_policy(question, policies)
        prompt = (
            f"<policy file=\"{source}\">\n{text or '(no matching policy found)'}\n</policy>\n\n"
            f"Customer question: {question}"
        )

        response = client.beta.messages.create(
            model=MODEL,
            max_tokens=2000,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": prompt}],
            output_config={"effort": "low"},
            # If the model declines a request, the API retries it on a suitable model.
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
        )

        if response.stop_reason == "refusal":
            answer = "Sorry, I can't help with that one."
        else:
            answer = "".join(b.text for b in response.content if b.type == "text")

        print(f"\n[picked: {source}]")
        print(f"Bot: {answer}\n")


if __name__ == "__main__":
    main()
