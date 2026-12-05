import argparse
import json
from pathlib import Path
import re
import subprocess
import tempfile


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("public_file", type=Path)
    parser.add_argument("image")
    parser.add_argument("--revision")
    args = parser.parse_args()
    if not re.fullmatch(r"temon-ovh:production-[0-9a-f]{16}", args.image):
        parser.error("invalid Temon production image tag")

    public = json.loads(args.public_file.read_text())
    command = ["docker", "build", "--memory=5g", "--cpu-period=100000",
               "--cpu-quota=300000", "-t", args.image]
    for name, value in public.items():
        if not name.startswith("NEXT_PUBLIC_") or not isinstance(value, str):
            parser.error("invalid public build argument")
        command.extend(["--build-arg", name + "=" + value])

    if args.revision is None:
        subprocess.run([*command, str(args.source)], check=True)
        return

    if (not re.fullmatch(r"[0-9a-f]{40}", args.revision) or
            args.image != "temon-ovh:production-" + args.revision[:16]):
        parser.error("revision does not match production image tag")
    revision = subprocess.check_output(
        ["git", "rev-parse", "HEAD"], cwd=args.source, text=True,
    ).strip()
    if revision != args.revision:
        raise RuntimeError("Temon build checkout revision mismatch")

    with tempfile.TemporaryDirectory(prefix="temon-image-") as directory:
        iid_file = Path(directory) / "image-id"
        archive = Path(directory) / "context.tar"
        with archive.open("wb") as context:
            subprocess.run(["git", "archive", "--format=tar", revision],
                           cwd=args.source, stdout=context, check=True)
        with archive.open("rb") as context:
            subprocess.run([
                *command, "--label", f"org.opencontainers.image.revision={revision}",
                "--iidfile", str(iid_file), "-",
            ], stdin=context, check=True)
        image_id = iid_file.read_text().strip()
        if not re.fullmatch(r"sha256:[0-9a-f]{64}", image_id):
            raise RuntimeError("Docker did not return an immutable image ID")
    print(json.dumps({"revision": revision, "imageId": image_id}))


if __name__ == "__main__":
    main()
