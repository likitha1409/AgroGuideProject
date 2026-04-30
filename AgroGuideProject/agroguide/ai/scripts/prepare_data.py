import os
import shutil
import argparse
import random

def prepare_data(raw_dir, out_dir, val_split, test_split):
    classes = os.listdir(raw_dir)
    print(f"Found {len(classes)} classes: {classes}")

    for cls in classes:
        cls_dir = os.path.join(raw_dir, cls)
        images = os.listdir(cls_dir)
        random.shuffle(images)

        n_total = len(images)
        n_val = int(n_total * val_split)
        n_test = int(n_total * test_split)

        splits = {
            "val": images[:n_val],
            "test": images[n_val:n_val + n_test],
            "train": images[n_val + n_test:]
        }

        for split, split_imgs in splits.items():
            split_dir = os.path.join(out_dir, split, cls)
            os.makedirs(split_dir, exist_ok=True)

            for i, img in enumerate(split_imgs, 1):
                src = os.path.join(cls_dir, img)
                dst = os.path.join(split_dir, img)

                if not os.path.exists(dst):  
                    try:
                        shutil.copy(src, dst)
                    except Exception as e:
                        print(f"Error copying {src} → {dst}: {e}")

                # progress print every 500 images
                if i % 500 == 0 or i == len(split_imgs):
                    print(f"[{split}] {cls}: {i}/{len(split_imgs)} copied")

    # Final summary
    print("\n✅ Dataset preparation complete!\n")
    for split in ["train", "val", "test"]:
        total = 0
        split_path = os.path.join(out_dir, split)
        for cls in os.listdir(split_path):
            n = len(os.listdir(os.path.join(split_path, cls)))
            total += n
        print(f"{split} set: {total} images")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--raw_dir", type=str, required=True, help="Path to raw dataset")
    parser.add_argument("--out_dir", type=str, required=True, help="Output path for split dataset")
    parser.add_argument("--val", type=float, default=0.2, help="Validation split ratio")
    parser.add_argument("--test", type=float, default=0.1, help="Test split ratio")
    args = parser.parse_args()

    prepare_data(args.raw_dir, args.out_dir, args.val, args.test)
