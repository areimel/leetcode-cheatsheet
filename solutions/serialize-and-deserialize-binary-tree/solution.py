from ds import TreeNode


# @start
class Codec:
    def serialize(self, root: TreeNode | None) -> str:
        out = []

        def dfs(node: TreeNode | None) -> None:
            if node is None:
                out.append("#")  # null marker pins down the shape
                return
            out.append(str(node.val))
            dfs(node.left)
            dfs(node.right)

        dfs(root)
        return ",".join(out)

    def deserialize(self, data: str) -> TreeNode | None:
        tokens = iter(data.split(","))

        def build() -> TreeNode | None:
            token = next(tokens)  # consume tokens in the same preorder
            if token == "#":
                return None
            node = TreeNode(int(token))
            node.left = build()
            node.right = build()
            return node

        return build()
# @end
