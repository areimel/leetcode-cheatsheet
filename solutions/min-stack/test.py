from solution import MinStack

s = MinStack()
s.push(-2)
s.push(0)
s.push(-3)
assert s.get_min() == -3
s.pop()
assert s.top() == 0
assert s.get_min() == -2  # min must roll back after popping the old minimum

d = MinStack()  # duplicate minimums: popping one copy must keep the other
d.push(1)
d.push(1)
d.pop()
assert d.get_min() == 1
assert d.top() == 1

m = MinStack()  # single element, then new smaller and larger values
m.push(5)
assert m.top() == 5 and m.get_min() == 5
m.push(7)
assert m.top() == 7 and m.get_min() == 5
m.push(3)
assert m.get_min() == 3
m.pop()
m.pop()
assert m.top() == 5 and m.get_min() == 5

n = MinStack()  # extreme values
n.push(2147483647)
n.push(-2147483648)
assert n.get_min() == -2147483648
n.pop()
assert n.get_min() == 2147483647
print("ok")
