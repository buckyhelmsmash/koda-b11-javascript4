
### Flowchart JS looping equilateral triangle

```mermaid
flowchart TB

str@{shape: stadium, label: Start}
i@{shape: rect, label: i = 0}
j@{shape: rect, label: j = 5}
k@{shape: rect, label: k = 0}
l1@{shape: diamond, label: i < 5}
l2@{shape: diamond, label: j > i}
l3@{shape: diamond, label: k <= i}
tri@{shape: rect, label: triangle = ""}
sp@{shape: rect, label: spaces = ""}
out@{shape: lean-r, label: Output spaces + triangle}
ip@{shape: rect, label: i++}
jm@{shape: rect, label: j--}
kp@{shape: rect, label: k++}
pspace@{shape: rect, label: spaces += " "}
ptri@{shape: rect, label: triangle += "* "}
stp@{shape: stadium, label: End}

str--->i--->l1--true-->tri--->sp--->j--->l2--true-->pspace--->jm--->l2
l1--false-->stp
l2--false-->k--->l3--true-->ptri--->kp--->l3
l3--false-->out--->ip--->l1
```

### Flowchart JS looping inverted right triangle

```mermaid
flowchart TB

str@{shape: stadium, label: Start}
x@{shape: rect, label: x = 5}
y@{shape: rect, label: y = x}
tri@{shape: rect, label: triangle = ""}
out@{shape: lean-r, label: Output triangle}
ptri@{shape: rect, label: triangle += "*"}
xm@{shape: rect, label: x--}
ym@{shape: rect, label: y--}
l1@{shape: diamond, label: x > 0}
l2@{shape: diamond, label: y > 0}
stp@{shape: stadium, label: End}

str--->x --->l1--true-->tri--->y--->l2--true-->ptri--->ym--->l2
l2--false-->out--->xm--->l1
l1--false-->stp
```

### Flowchart JS looping square

```mermaid
flowchart TB

str@{shape: stadium, label: Start}
x@{shape: rect, label: x = 0}
y@{shape: rect, label: y = 0}
sq@{shape: rect, label: square = ""}
l1@{shape: diamond, label: x < 5}
l2@{shape: diamond, label: y < 5}
out@{shape: lean-r, label: Output square}
con@{shape: diamond, label: x === 0 || x === 4 || y === 0 || y === 4}
xp@{shape: rect, label: x++}
yp@{shape: rect, label: y++}
pb@{shape: rect, label: square += "* "}
ps@{shape: rect, label: square += "  "}
stp@{shape: stadium, label: End}

str--->x --->l1--false-->stp
l1--true-->sq--->y--->l2--true-->con--true-->pb--->yp--->l2
con--false-->ps--->yp
l2--false-->out--->xp--->l1
```

### Flowchart JS looping checkbox

```mermaid
flowchart TB

str@{shape: stadium, label: Start}
x@{shape: rect, label: x = 0}
y@{shape: rect, label: y = 0}
sq@{shape: rect, label: square = ""}
l1@{shape: diamond, label: x < 5}
l2@{shape: diamond, label: y < 5}
out@{shape: lean-r, label: Output square}
con@{shape: diamond, label: (x === 1 && y === 2) || (x === 2 && y === 1) || (x === 2 && y === 3) || (x === 3 && y === 2)}
xp@{shape: rect, label: x++}
yp@{shape: rect, label: y++}
pb@{shape: rect, label: square += "* "}
ps@{shape: rect, label: square += "  "}
stp@{shape: stadium, label: End}

str--->x --->l1--false-->stp
l1--true-->sq--->y--->l2--true-->con--true-->ps--->yp--->l2
con--false-->pb--->yp
l2--false-->out--->xp--->l1
```
