import os
import re

root_path = r"E:\react\psyapp\src"  # ✅ Replace with your target path
output_file = "gpt_context2.txt"

extensions = {".js", ".jsx", ".ts", ".tsx"}

# Helper to extract balanced block after 'return'
def extract_balanced_block(text, start_index):
    stack = []
    block = ""
    i = start_index

    open_char = text[i]
    close_char = ")" if open_char == "(" else "}"

    while i < len(text):
        c = text[i]
        block += c
        if c == open_char:
            stack.append(c)
        elif c == close_char:
            stack.pop()
            if not stack:
                break
        i += 1

    return block, i

results = []

for dirpath, _, filenames in os.walk(root_path):
    for filename in filenames:
        if os.path.splitext(filename)[1] in extensions:
            file_path = os.path.join(dirpath, filename)
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()

                    pattern = re.compile(r'return\s*([\(\{])', re.MULTILINE)
                    for match in pattern.finditer(content):
                        start = match.start(1)
                        block, end = extract_balanced_block(content, start)
                        results.append(f"--- {file_path} ---\nreturn {block}\n")
            except Exception as e:
                print(f"❌ Error reading {file_path}: {e}")

# Write to file
with open(output_file, "w", encoding="utf-8") as f:
    f.write("\n".join(results))

print(f"✅ Done. Extracted return blocks saved to '{output_file}'")
