import os
import subprocess
import time

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
html_path = os.path.abspath('index.html').replace(os.sep, '/')

# 1. Screenshot with Dropdown Open
script_dropdown = """
<!DOCTYPE html>
<html>
<head>
  <meta http-equiv="refresh" content="0;url=file:///{HTML_PATH}">
</head>
</html>
"""

# Let's take screenshots using Chrome
# First test: Page with dropdown open
out_dropdown = os.path.abspath('screenshot_test_dropdown.png')
subprocess.run([
    chrome,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1400,900',
    f'--screenshot={out_dropdown}',
    f'file:///{html_path}'
], check=True)

print('Base screenshot generated.')
