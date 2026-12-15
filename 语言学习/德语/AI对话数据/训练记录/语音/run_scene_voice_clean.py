# Wrapper: sanitize proxy env before httpx.Client() reads it, then run scene_voice.py.
# The host injects NO_PROXY containing "[::1]" into child processes, which makes
# httpx fail with "Invalid port: ':1]'". Clean it inside the process.
import os
import runpy
import sys

os.environ["NO_PROXY"] = "localhost,127.0.0.1,::1"
os.environ["no_proxy"] = "localhost,127.0.0.1,::1"
# gen_audio 用管道收集输出时，Windows 默认 gbk 会因角色名/中文日志报 UnicodeEncodeError。
for _stream in (sys.stdout, sys.stderr):
    if hasattr(_stream, "reconfigure"):
        _stream.reconfigure(encoding="utf-8", errors="replace")

TOOL = r"E:\AI workpace\voice-relay\tools\scene_voice.py"
sys.argv = [TOOL] + sys.argv[1:]
runpy.run_path(TOOL, run_name="__main__")