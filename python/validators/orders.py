from decimal import Decimal

def valid_protection(side, entry, sl, tp):
    entry, sl, tp = map(Decimal, (entry, sl, tp))
    if side == "Buy":
        return sl < entry < tp
    if side == "Sell":
        return tp < entry < sl
    raise ValueError("Unsupported side")

def remaining_volume(original, closed, step):
    original, closed, step = map(Decimal, (original, closed, step))
    if step <= 0 or not 0 < closed <= original or closed % step or original % step:
        raise ValueError("Invalid volume")
    return original - closed
