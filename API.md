# API Reference <a name="API Reference" id="api-reference"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### TailscaleLambdaExtension <a name="TailscaleLambdaExtension" id="tailscale-lambda-extension.TailscaleLambdaExtension"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

A Lambda Layer that contains the Tailscale extension.

It starts the Tailscale daemon and connects to the Tailscale
network exposing a SOCKS5 proxy on port 1050 (`socks://localhost:1055`) to be accessed by the main Lambda runtime
process.

The Lambda function using this layer requires the following Environment Variables:
- `TS_SECRET_API_KEY` - The name of the AWS Secrets Manager secret that contains the Tailscale API Key.
- `TS_HOSTNAME` - The "Machine" name as shown in the Tailscale admin console.

Optional Environment Variables:
- `TS_ADVERTISE_TAGS` - Comma-separated Tailscale ACL tags to advertise (e.g. `tag:lambda`).
- `TS_EXIT_NODE` - Tailscale IP of the exit node to route traffic through.
- `TS_EXIT_NODE_REQUIRED` - Set to `true` to fail if exit node is unreachable (default: `false`).
- `TS_EXIT_NODE_PING_TIMEOUT` - Per-ping timeout when waiting for exit node (default: `2000ms`).
- `TS_EXIT_NODE_PING_RETRIES` - Number of ping attempts when waiting for exit node (default: `10`).

#### Initializers <a name="Initializers" id="tailscale-lambda-extension.TailscaleLambdaExtension.Initializer"></a>

```typescript
import { TailscaleLambdaExtension } from 'tailscale-lambda-extension'

new TailscaleLambdaExtension(scope: Construct, id: string, props?: TailscaleLambdaExtensionProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.props">props</a></code> | <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtensionProps">TailscaleLambdaExtensionProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Optional</sup> <a name="props" id="tailscale-lambda-extension.TailscaleLambdaExtension.Initializer.parameter.props"></a>

- *Type:* <a href="#tailscale-lambda-extension.TailscaleLambdaExtensionProps">TailscaleLambdaExtensionProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="tailscale-lambda-extension.TailscaleLambdaExtension.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="tailscale-lambda-extension.TailscaleLambdaExtension.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="tailscale-lambda-extension.TailscaleLambdaExtension.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="tailscale-lambda-extension.TailscaleLambdaExtension.isConstruct"></a>

```typescript
import { TailscaleLambdaExtension } from 'tailscale-lambda-extension'

TailscaleLambdaExtension.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="tailscale-lambda-extension.TailscaleLambdaExtension.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtension.property.layer">layer</a></code> | <code>aws-cdk-lib.aws_lambda.LayerVersion</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="tailscale-lambda-extension.TailscaleLambdaExtension.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `layer`<sup>Required</sup> <a name="layer" id="tailscale-lambda-extension.TailscaleLambdaExtension.property.layer"></a>

```typescript
public readonly layer: LayerVersion;
```

- *Type:* aws-cdk-lib.aws_lambda.LayerVersion

---


## Structs <a name="Structs" id="Structs"></a>

### TailscaleLambdaExtensionProps <a name="TailscaleLambdaExtensionProps" id="tailscale-lambda-extension.TailscaleLambdaExtensionProps"></a>

#### Initializer <a name="Initializer" id="tailscale-lambda-extension.TailscaleLambdaExtensionProps.Initializer"></a>

```typescript
import { TailscaleLambdaExtensionProps } from 'tailscale-lambda-extension'

const tailscaleLambdaExtensionProps: TailscaleLambdaExtensionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#tailscale-lambda-extension.TailscaleLambdaExtensionProps.property.options">options</a></code> | <code>aws-cdk-lib.aws_lambda.LayerVersionOptions</code> | *No description.* |

---

##### `options`<sup>Optional</sup> <a name="options" id="tailscale-lambda-extension.TailscaleLambdaExtensionProps.property.options"></a>

```typescript
public readonly options: LayerVersionOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.LayerVersionOptions

---



