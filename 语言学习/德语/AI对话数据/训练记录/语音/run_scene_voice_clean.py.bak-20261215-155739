# Wrapper: sanitize proxy env before httpx.Client() reads it, then run scene_voice.py.
# The host injects NO_PROXY containing "[::1]" into child processes, which makes
# httpx fail with "Invalid port: ':1]'". Clean it inside the process.
import os
import runpy
import sys

os.environ["NO_PROXY"] = "localhost,127.0.0.1,::1"
os.environ["no_proxy"] = "localhost,127.0.0.1,::1"

TOOL = r"E:\AI workpace\voice-relay\tools\scene_voice.py"
sys.argv = [TOOL] + sys.argv[1:]
runpy.run_path(TOOL, run_name="__main__")