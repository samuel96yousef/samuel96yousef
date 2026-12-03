"""Fallback source packaging when the Sites helper is absent in the environment.

Receives a short-lived repository credential on hidden stdin; never persists it.
"""
import json, os, subprocess, sys, termios
from pathlib import Path

root = Path(__file__).resolve().parent.parent
fd = sys.stdin.fileno()
old = termios.tcgetattr(fd)
new = old.copy(); new[3] &= ~termios.ECHO
termios.tcsetattr(fd, termios.TCSADRAIN, new)
print('Ready for Site repository credential on hidden stdin.', flush=True)
try: credential = json.loads(sys.stdin.readline())
finally: termios.tcsetattr(fd, termios.TCSADRAIN, old)

env = os.environ.copy()
env['GIT_TERMINAL_PROMPT'] = '0'
for key in ['GIT_TRACE', 'GIT_TRACE_CURL', 'GIT_CURL_VERBOSE']: env.pop(key, None)
if credential.get('auth_mode') != 'work_proxy':
    assert credential.get('auth_mode') == 'http_extra_header', 'Unsupported Git auth mode'
    env.update(GIT_CONFIG_COUNT='2', GIT_CONFIG_KEY_0='http.extraHeader', GIT_CONFIG_VALUE_0='Authorization: Bearer '+credential['token'], GIT_CONFIG_KEY_1='credential.helper', GIT_CONFIG_VALUE_1='')

def run(args, private=False):
    result = subprocess.run(args, cwd=root, env=env if private else None, text=True, capture_output=True)
    if result.returncode:
        message = result.stderr.replace(credential.get('token','\0'), '[redacted]')
        raise RuntimeError(message)
    return result.stdout.strip()

run(['python', 'scripts/build-pages.py'])
run(['node', '--check', 'dist/routes.js'])
run(['node', '--check', 'dist/inquiry.js'])
run(['node', '--check', 'dist/app.js'])
run(['node', '--check', 'dist/gallery.js'])
run(['node', '--check', 'dist/experience.js'])
run(['node', '--check', 'dist/annnimate.js'])
run(['node', '--check', 'dist/stack.js'])
run(['node', '--check', 'dist/photo-trail.js'])
run(['node', '--check', 'dist/packages.js'])
run(['node', '--check', 'dist/calendar.js'])
run(['python', 'scripts/check-site.py'])
branch = credential['branch']; remote = credential['remote_url']
if not (root/'.git').exists():
    run(['git', 'init', '-b', branch])
    run(['git', 'remote', 'add', 'origin', remote])
    refs = run(['git', 'ls-remote', '--heads', 'origin', branch], True)
    if refs:
        run(['git', 'fetch', 'origin', branch], True)
        run(['git', 'reset', '--mixed', 'FETCH_HEAD'])
run(['git', 'add', '.'])
if run(['git', 'status', '--porcelain']):
    run(['git', '-c', 'user.name=Codex', '-c', 'user.email=codex@openai.com', 'commit', '-m', 'Refine photographic reveals and coordinated section motion'])
commit = run(['git', 'rev-parse', 'HEAD'])
run(['git', 'push', '-u', 'origin', branch], True)
remote_head = run(['git', 'ls-remote', 'origin', 'refs/heads/'+branch], True).split()[0]
assert remote_head == commit, 'Remote source does not match local source'
assert not run(['git', 'status', '--porcelain']), 'Source changed before packaging'
archive = root.parent/'kerolos-deploy.tar.gz'
run(['tar', '-czf', str(archive), '.openai', 'dist'])
manifest = json.loads((root/'.openai/hosting.json').read_text())
print(json.dumps({'project_id':manifest['project_id'], 'commit_sha':commit, 'archive':str(archive)}), flush=True)
