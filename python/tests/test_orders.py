import pytest
from decimal import Decimal
from python.validators.orders import valid_protection, remaining_volume

@pytest.mark.parametrize("side,sl,tp,expected", [
    ("Buy","1.09","1.11",True), ("Sell","1.11","1.09",True),
    ("Buy","1.10","1.11",False), ("Sell","1.09","1.11",False)])
def test_protection(side,sl,tp,expected):
    assert valid_protection(side,"1.10",sl,tp) == expected

def test_partial_close():
    assert remaining_volume("0.03","0.01","0.01") == Decimal("0.02")

@pytest.mark.parametrize("closed", ["0","0.04","0.015"])
def test_invalid_close(closed):
    with pytest.raises(ValueError):
        remaining_volume("0.03",closed,"0.01")
