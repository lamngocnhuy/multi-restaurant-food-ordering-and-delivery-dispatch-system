import argparse
import os
import secrets
import sys


def main():
    parser = argparse.ArgumentParser(description="Start Food Dispatch System locally.")
    parser.add_argument("--init-demo", action="store_true", help="Add missing sample menu items.")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    # Avoid the WMI lookup that can hang while importing SQLAlchemy on Windows.
    if sys.platform == "win32":
        sys.modules["_wmi"] = None

    if not os.environ.get("FOOD_DISPATCH_AUTH_SECRET"):
        os.environ["FOOD_DISPATCH_AUTH_SECRET"] = secrets.token_hex(32)

    import uvicorn
    from scripts import migrate_dispatch_status, migrate_order_options, seed_extended_menu

    migrate_dispatch_status.main()
    migrate_order_options.main()
    if args.init_demo:
        seed_extended_menu.main()
    else:
        seed_extended_menu.ensure_category_column()

    uvicorn.run("api.main:app", host="127.0.0.1", port=args.port)


if __name__ == "__main__":
    main()