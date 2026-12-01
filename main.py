#!/usr/bin/env python3
"""Entry for the make.fun bounty "One Word for Monday".

Prints the one-word entry and validates it against the gate:
exactly one word, nothing else.
"""

ENTRY = "Mourn-day"


def main() -> None:
    print(ENTRY)
    words = ENTRY.split()
    assert len(words) == 1, f"expected exactly one word, got {len(words)}"
    assert ENTRY == words[0], "entry must be exactly one word with no extra whitespace"
    print("OK: exactly one word")


if __name__ == "__main__":
    main()
