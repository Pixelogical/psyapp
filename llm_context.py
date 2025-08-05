import os

def generate_gpt_context(root_path, context_threshold=8000, output_file="gptcontext.txt"):
    output = []

    # Step 1: Write directory hierarchy
    output.append("# Project Directory Structure\n")
    for dirpath, dirnames, filenames in os.walk(root_path):
        depth = dirpath.replace(root_path, '').count(os.sep)
        indent = '  ' * depth
        output.append(f"{indent}- {os.path.basename(dirpath)}/")
        for file in filenames:
            output.append(f"{indent}  - {file}")
    
    output.append("\n\n# Source File Contents\n")
    
    total_chars = 0

    # Step 2: Read file contents
    for dirpath, _, filenames in os.walk(root_path):
        for filename in filenames:
            if filename.endswith((".js", ".jsx", ".ts", ".tsx")):
                file_path = os.path.join(dirpath, filename)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        code = f.read()
                        decorated = (
                            f"\n\n--- START OF {filename} ---\n"
                            f"// Path: {os.path.relpath(file_path, root_path)}\n\n"
                            f"{code}\n"
                            f"--- END OF {filename} ---\n"
                        )
                        if total_chars + len(decorated) > context_threshold:
                            output.append(f"\n--- Context threshold reached. Skipping remaining files. ---\n")
                            with open(output_file, 'w', encoding='utf-8') as out_file:
                                out_file.write('\n'.join(output))
                            print(f"[✔] Output written to {output_file} with threshold limit.")
                            return
                        output.append(decorated)
                        total_chars += len(set(decorated.split(" ")))
                except Exception as e:
                    print(f"Error reading {file_path}: {e}")

    with open(output_file, 'w', encoding='utf-8') as out_file:
        out_file.write('\n'.join(output))
    print(f"[✔] Full output written to {output_file}")

# Example usage
generate_gpt_context(r"E:\react\psyapp\src", context_threshold=5000)
