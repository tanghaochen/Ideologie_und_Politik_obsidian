# -*- coding: utf-8 -*-
"""Probe 6: voice director instructions, plugin consent/chain, room notice full, capability meta."""
import json, sys, io, os

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
S = r"C:\Users\17741\.ds-bot"
st = json.loads(open(S + r"\bot\state.json", "rb").read().decode("utf-8"))

print("=== 语音导演 instructions (full) ===")
print(st["bots"]["session-51c1bb08-a7a9-4a74-b6e2-42a4ef0a557f"]["instructions"])

print("\n=== 视觉导演 instructions (full) ===")
print(st["bots"]["session-10725a2c-dfb2-42e9-ab45-c295e1de5022"]["instructions"])

print("\n=== 整合者 instructions (full) ===")
print(st["bots"]["session-6befce44-a7c8-4fe0-bc4d-5c892d60b364"]["instructions"])
