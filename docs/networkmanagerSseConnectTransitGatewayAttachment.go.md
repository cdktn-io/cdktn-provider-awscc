# `networkmanagerSseConnectTransitGatewayAttachment` Submodule <a name="`networkmanagerSseConnectTransitGatewayAttachment` Submodule" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachment <a name="NetworkmanagerSseConnectTransitGatewayAttachment" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment | awscc_networkmanager_sse_connect_transit_gateway_attachment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NewNetworkmanagerSseConnectTransitGatewayAttachment(scope Construct, id *string, config NetworkmanagerSseConnectTransitGatewayAttachmentConfig) NetworkmanagerSseConnectTransitGatewayAttachment
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig">NetworkmanagerSseConnectTransitGatewayAttachmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig">NetworkmanagerSseConnectTransitGatewayAttachmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachment_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachment_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachment_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachment_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the NetworkmanagerSseConnectTransitGatewayAttachment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing NetworkmanagerSseConnectTransitGatewayAttachment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the NetworkmanagerSseConnectTransitGatewayAttachment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId">OwnerAccountId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn">SseConnectTransitGatewayAttachmentArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId">SseConnectTransitGatewayAttachmentId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state">State</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId">TransitGatewayAttachmentId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput">SseConnectIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput">TransitGatewayArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId">SseConnectId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn">TransitGatewayArn</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `OwnerAccountId`<sup>Required</sup> <a name="OwnerAccountId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId"></a>

```go
func OwnerAccountId() *string
```

- *Type:* *string

---

##### `SseConnectTransitGatewayAttachmentArn`<sup>Required</sup> <a name="SseConnectTransitGatewayAttachmentArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn"></a>

```go
func SseConnectTransitGatewayAttachmentArn() *string
```

- *Type:* *string

---

##### `SseConnectTransitGatewayAttachmentId`<sup>Required</sup> <a name="SseConnectTransitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId"></a>

```go
func SseConnectTransitGatewayAttachmentId() *string
```

- *Type:* *string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state"></a>

```go
func State() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags"></a>

```go
func Tags() NetworkmanagerSseConnectTransitGatewayAttachmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a>

---

##### `TransitGatewayAttachmentId`<sup>Required</sup> <a name="TransitGatewayAttachmentId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId"></a>

```go
func TransitGatewayAttachmentId() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `SseConnectIdInput`<sup>Optional</sup> <a name="SseConnectIdInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput"></a>

```go
func SseConnectIdInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `TransitGatewayArnInput`<sup>Optional</sup> <a name="TransitGatewayArnInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput"></a>

```go
func TransitGatewayArnInput() *string
```

- *Type:* *string

---

##### `SseConnectId`<sup>Required</sup> <a name="SseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId"></a>

```go
func SseConnectId() *string
```

- *Type:* *string

---

##### `TransitGatewayArn`<sup>Required</sup> <a name="TransitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn"></a>

```go
func TransitGatewayArn() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentConfig <a name="NetworkmanagerSseConnectTransitGatewayAttachmentConfig" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

&networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	SseConnectId: *string,
	TransitGatewayArn: *string,
	Tags: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId">SseConnectId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn">TransitGatewayArn</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags">Tags</a></code> | <code>interface{}</code> | An array of key-value pairs to apply to this resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `SseConnectId`<sup>Required</sup> <a name="SseConnectId" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId"></a>

```go
SseConnectId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `TransitGatewayArn`<sup>Required</sup> <a name="TransitGatewayArn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn"></a>

```go
TransitGatewayArn *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

### NetworkmanagerSseConnectTransitGatewayAttachmentTags <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

&networkmanagersseconnecttransitgatewayattachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#key | NetworkmanagerSseConnectTransitGatewayAttachment#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#value | NetworkmanagerSseConnectTransitGatewayAttachment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentTagsList <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsList" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NewNetworkmanagerSseConnectTransitGatewayAttachmentTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NetworkmanagerSseConnectTransitGatewayAttachmentTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get"></a>

```go
func Get(index *f64) NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/networkmanager/v3/networkmanagersseconnecttransitgatewayattachment"

networkmanagersseconnecttransitgatewayattachment.NewNetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



