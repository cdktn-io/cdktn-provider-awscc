# `amplifygen3Environment` Submodule <a name="`amplifygen3Environment` Submodule" id="@cdktn/provider-awscc.amplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3Environment <a name="Amplifygen3Environment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3Environment(scope Construct, id *string, config Amplifygen3EnvironmentConfig) Amplifygen3Environment
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig">Amplifygen3EnvironmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig">Amplifygen3EnvironmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend">PutBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables">PutEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig">PutGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig">PutNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig">PutSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs">PutWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb">PutWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend">ResetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode">ResetEnvironmentRolePermissionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables">ResetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig">ResetGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig">ResetNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig">ResetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs">ResetWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb">ResetWeb</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutBackend` <a name="PutBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend"></a>

```go
func PutBackend(value Amplifygen3EnvironmentBackend)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables"></a>

```go
func PutEnvironmentVariables(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGradualRolloutConfig` <a name="PutGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig"></a>

```go
func PutGradualRolloutConfig(value Amplifygen3EnvironmentGradualRolloutConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `PutNetworkConfig` <a name="PutNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig"></a>

```go
func PutNetworkConfig(value Amplifygen3EnvironmentNetworkConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `PutSourceConfig` <a name="PutSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig"></a>

```go
func PutSourceConfig(value Amplifygen3EnvironmentSourceConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `PutWafLogConfigs` <a name="PutWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs"></a>

```go
func PutWafLogConfigs(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs.parameter.value"></a>

- *Type:* interface{}

---

##### `PutWeb` <a name="PutWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb"></a>

```go
func PutWeb(value Amplifygen3EnvironmentWeb)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `ResetBackend` <a name="ResetBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend"></a>

```go
func ResetBackend()
```

##### `ResetEnvironmentRolePermissionMode` <a name="ResetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode"></a>

```go
func ResetEnvironmentRolePermissionMode()
```

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables"></a>

```go
func ResetEnvironmentVariables()
```

##### `ResetGradualRolloutConfig` <a name="ResetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig"></a>

```go
func ResetGradualRolloutConfig()
```

##### `ResetNetworkConfig` <a name="ResetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig"></a>

```go
func ResetNetworkConfig()
```

##### `ResetSourceConfig` <a name="ResetSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig"></a>

```go
func ResetSourceConfig()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags"></a>

```go
func ResetTags()
```

##### `ResetWafLogConfigs` <a name="ResetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs"></a>

```go
func ResetWafLogConfigs()
```

##### `ResetWeb` <a name="ResetWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb"></a>

```go
func ResetWeb()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.Amplifygen3Environment_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.Amplifygen3Environment_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.Amplifygen3Environment_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.Amplifygen3Environment_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the Amplifygen3Environment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing Amplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn">EnvironmentArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs">WafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput">AppNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput">BackendInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput">EnvironmentNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput">EnvironmentRoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput">EnvironmentRolePermissionModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput">GradualRolloutConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput">NetworkConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput">SourceConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput">WafLogConfigsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput">WebInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName">AppName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName">EnvironmentName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend"></a>

```go
func Backend() Amplifygen3EnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `EnvironmentArn`<sup>Required</sup> <a name="EnvironmentArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn"></a>

```go
func EnvironmentArn() *string
```

- *Type:* *string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables"></a>

```go
func EnvironmentVariables() Amplifygen3EnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `GradualRolloutConfig`<sup>Required</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig"></a>

```go
func GradualRolloutConfig() Amplifygen3EnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `NetworkConfig`<sup>Required</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig"></a>

```go
func NetworkConfig() Amplifygen3EnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig"></a>

```go
func SourceConfig() Amplifygen3EnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags"></a>

```go
func Tags() Amplifygen3EnvironmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a>

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `WafLogConfigs`<sup>Required</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs"></a>

```go
func WafLogConfigs() Amplifygen3EnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web"></a>

```go
func Web() Amplifygen3EnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a>

---

##### `AppNameInput`<sup>Optional</sup> <a name="AppNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput"></a>

```go
func AppNameInput() *string
```

- *Type:* *string

---

##### `BackendInput`<sup>Optional</sup> <a name="BackendInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput"></a>

```go
func BackendInput() interface{}
```

- *Type:* interface{}

---

##### `EnvironmentNameInput`<sup>Optional</sup> <a name="EnvironmentNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput"></a>

```go
func EnvironmentNameInput() *string
```

- *Type:* *string

---

##### `EnvironmentRoleArnInput`<sup>Optional</sup> <a name="EnvironmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput"></a>

```go
func EnvironmentRoleArnInput() *string
```

- *Type:* *string

---

##### `EnvironmentRolePermissionModeInput`<sup>Optional</sup> <a name="EnvironmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput"></a>

```go
func EnvironmentRolePermissionModeInput() *string
```

- *Type:* *string

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput"></a>

```go
func EnvironmentVariablesInput() interface{}
```

- *Type:* interface{}

---

##### `GradualRolloutConfigInput`<sup>Optional</sup> <a name="GradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput"></a>

```go
func GradualRolloutConfigInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkConfigInput`<sup>Optional</sup> <a name="NetworkConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput"></a>

```go
func NetworkConfigInput() interface{}
```

- *Type:* interface{}

---

##### `SourceConfigInput`<sup>Optional</sup> <a name="SourceConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput"></a>

```go
func SourceConfigInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `WafLogConfigsInput`<sup>Optional</sup> <a name="WafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput"></a>

```go
func WafLogConfigsInput() interface{}
```

- *Type:* interface{}

---

##### `WebInput`<sup>Optional</sup> <a name="WebInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput"></a>

```go
func WebInput() interface{}
```

- *Type:* interface{}

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName"></a>

```go
func AppName() *string
```

- *Type:* *string

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName"></a>

```go
func EnvironmentName() *string
```

- *Type:* *string

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn"></a>

```go
func EnvironmentRoleArn() *string
```

- *Type:* *string

---

##### `EnvironmentRolePermissionMode`<sup>Required</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode"></a>

```go
func EnvironmentRolePermissionMode() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3EnvironmentBackend <a name="Amplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentBackend {
	Auth: *string,
	Database: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase,
	DatabaseLogConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth">Auth</a></code> | <code>*string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `Auth`<sup>Optional</sup> <a name="Auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth"></a>

```go
Auth *string
```

- *Type:* *string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#auth Amplifygen3Environment#auth}

---

##### `Database`<sup>Optional</sup> <a name="Database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database"></a>

```go
Database Amplifygen3EnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database Amplifygen3Environment#database}

---

##### `DatabaseLogConfig`<sup>Optional</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig"></a>

```go
DatabaseLogConfig Amplifygen3EnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database_log_config Amplifygen3Environment#database_log_config}

---

### Amplifygen3EnvironmentBackendDatabase <a name="Amplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentBackendDatabase {
	BackupRetentionDays: *f64,
	MaxBackendCapacityUnits: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>*f64</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>*f64</code> | The maximum backend capacity units. |

---

##### `BackupRetentionDays`<sup>Optional</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays"></a>

```go
BackupRetentionDays *f64
```

- *Type:* *f64

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backup_retention_days Amplifygen3Environment#backup_retention_days}

---

##### `MaxBackendCapacityUnits`<sup>Optional</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```go
MaxBackendCapacityUnits *f64
```

- *Type:* *f64

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#max_backend_capacity_units Amplifygen3Environment#max_backend_capacity_units}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentBackendDatabaseLogConfig {
	CloudwatchLogsConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig,
	S3Config: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```go
CloudwatchLogsConfig Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```go
S3Config Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
	SamplingRate: *f64,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config {
	BucketArn: *string,
	SamplingRate: *f64,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>*string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```go
BucketArn *string
```

- *Type:* *string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentConfig <a name="Amplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	AppName: *string,
	EnvironmentName: *string,
	EnvironmentRoleArn: *string,
	Backend: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentBackend,
	EnvironmentRolePermissionMode: *string,
	EnvironmentVariables: interface{},
	GradualRolloutConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig,
	NetworkConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig,
	SourceConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig,
	Tags: interface{},
	WafLogConfigs: interface{},
	Web: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWeb,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName">AppName</a></code> | <code>*string</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName">EnvironmentName</a></code> | <code>*string</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>*string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>*string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables">EnvironmentVariables</a></code> | <code>interface{}</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags">Tags</a></code> | <code>interface{}</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs">WafLogConfigs</a></code> | <code>interface{}</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName"></a>

```go
AppName *string
```

- *Type:* *string

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName"></a>

```go
EnvironmentName *string
```

- *Type:* *string

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn"></a>

```go
EnvironmentRoleArn *string
```

- *Type:* *string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `Backend`<sup>Optional</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend"></a>

```go
Backend Amplifygen3EnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `EnvironmentRolePermissionMode`<sup>Optional</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode"></a>

```go
EnvironmentRolePermissionMode *string
```

- *Type:* *string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables"></a>

```go
EnvironmentVariables interface{}
```

- *Type:* interface{}

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `GradualRolloutConfig`<sup>Optional</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig"></a>

```go
GradualRolloutConfig Amplifygen3EnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `NetworkConfig`<sup>Optional</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig"></a>

```go
NetworkConfig Amplifygen3EnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `SourceConfig`<sup>Optional</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig"></a>

```go
SourceConfig Amplifygen3EnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `WafLogConfigs`<sup>Optional</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs"></a>

```go
WafLogConfigs interface{}
```

- *Type:* interface{}

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#waf_log_configs Amplifygen3Environment#waf_log_configs}

---

##### `Web`<sup>Optional</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web"></a>

```go
Web Amplifygen3EnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#web Amplifygen3Environment#web}

---

### Amplifygen3EnvironmentEnvironmentVariables <a name="Amplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentEnvironmentVariables {
	Comment: *string,
	Key: *string,
	Scope: *string,
	Type: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment">Comment</a></code> | <code>*string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key">Key</a></code> | <code>*string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope">Scope</a></code> | <code>*string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type">Type</a></code> | <code>*string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value">Value</a></code> | <code>*string</code> | The write-only value of the environment variable. |

---

##### `Comment`<sup>Optional</sup> <a name="Comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment"></a>

```go
Comment *string
```

- *Type:* *string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#comment Amplifygen3Environment#comment}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key"></a>

```go
Key *string
```

- *Type:* *string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope"></a>

```go
Scope *string
```

- *Type:* *string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type"></a>

```go
Type *string
```

- *Type:* *string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#type Amplifygen3Environment#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value"></a>

```go
Value *string
```

- *Type:* *string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentGradualRolloutConfig <a name="Amplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentGradualRolloutConfig {
	PresetConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `PresetConfig`<sup>Optional</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig"></a>

```go
PresetConfig Amplifygen3EnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset_config Amplifygen3Environment#preset_config}

---

### Amplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig {
	Preset: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset">Preset</a></code> | <code>*string</code> | The rollout preset. |

---

##### `Preset`<sup>Optional</sup> <a name="Preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```go
Preset *string
```

- *Type:* *string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset Amplifygen3Environment#preset}

---

### Amplifygen3EnvironmentNetworkConfig <a name="Amplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentNetworkConfig {
	BuildNetworkConnectorArn: *string,
	ComputeNetworkConnectorArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>*string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>*string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `BuildNetworkConnectorArn`<sup>Optional</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```go
BuildNetworkConnectorArn *string
```

- *Type:* *string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#build_network_connector_arn Amplifygen3Environment#build_network_connector_arn}

---

##### `ComputeNetworkConnectorArn`<sup>Optional</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```go
ComputeNetworkConnectorArn *string
```

- *Type:* *string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#compute_network_connector_arn Amplifygen3Environment#compute_network_connector_arn}

---

### Amplifygen3EnvironmentSourceConfig <a name="Amplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentSourceConfig {
	GitSource: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `GitSource`<sup>Optional</sup> <a name="GitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource"></a>

```go
GitSource Amplifygen3EnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#git_source Amplifygen3Environment#git_source}

---

### Amplifygen3EnvironmentSourceConfigGitSource <a name="Amplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentSourceConfigGitSource {
	BranchMatchPatterns: *[]*string,
	DeploymentTriggerEvents: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>*[]*string</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>*[]*string</code> | The Git events that start a deployment. |

---

##### `BranchMatchPatterns`<sup>Optional</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```go
BranchMatchPatterns *[]*string
```

- *Type:* *[]*string

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#branch_match_patterns Amplifygen3Environment#branch_match_patterns}

---

##### `DeploymentTriggerEvents`<sup>Optional</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```go
DeploymentTriggerEvents *[]*string
```

- *Type:* *[]*string

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#deployment_trigger_events Amplifygen3Environment#deployment_trigger_events}

---

### Amplifygen3EnvironmentTags <a name="Amplifygen3EnvironmentTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key">Key</a></code> | <code>*string</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value">Value</a></code> | <code>*string</code> | The tag value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentWafLogConfigs <a name="Amplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWafLogConfigs {
	CloudwatchLogsConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig,
	S3Config: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```go
CloudwatchLogsConfig Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config"></a>

```go
S3Config Amplifygen3EnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig {
	LogGroupArn: *string,
	SamplingRate: *f64,
	Scope: *string,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">Scope</a></code> | <code>*string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `LogGroupArn`<sup>Optional</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```go
LogGroupArn *string
```

- *Type:* *string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#log_group_arn Amplifygen3Environment#log_group_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```go
Scope *string
```

- *Type:* *string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWafLogConfigsS3Config <a name="Amplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWafLogConfigsS3Config {
	BucketArn: *string,
	SamplingRate: *f64,
	Scope: *string,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn">BucketArn</a></code> | <code>*string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope">Scope</a></code> | <code>*string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```go
BucketArn *string
```

- *Type:* *string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope"></a>

```go
Scope *string
```

- *Type:* *string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWeb <a name="Amplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWeb {
	AccessLogConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig,
	EnvironmentAliasConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig,
	SkewProtectionConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `AccessLogConfig`<sup>Optional</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig"></a>

```go
AccessLogConfig Amplifygen3EnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#access_log_config Amplifygen3Environment#access_log_config}

---

##### `EnvironmentAliasConfig`<sup>Optional</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig"></a>

```go
EnvironmentAliasConfig Amplifygen3EnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_alias_config Amplifygen3Environment#environment_alias_config}

---

##### `SkewProtectionConfig`<sup>Optional</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig"></a>

```go
SkewProtectionConfig Amplifygen3EnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#skew_protection_config Amplifygen3Environment#skew_protection_config}

---

### Amplifygen3EnvironmentWebAccessLogConfig <a name="Amplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWebAccessLogConfig {
	CloudwatchLogsConfig: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig,
	S3Config: github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```go
CloudwatchLogsConfig Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config"></a>

```go
S3Config Amplifygen3EnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig {
	SamplingRate: *f64,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config {
	BucketArn: *string,
	SamplingRate: *f64,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>*string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status">Status</a></code> | <code>*string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```go
BucketArn *string
```

- *Type:* *string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig {
	RoutingMode: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode">RoutingMode</a></code> | <code>*string</code> | The routing mode. |

---

##### `RoutingMode`<sup>Optional</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```go
RoutingMode *string
```

- *Type:* *string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#routing_mode Amplifygen3Environment#routing_mode}

---

### Amplifygen3EnvironmentWebSkewProtectionConfig <a name="Amplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

&amplifygen3environment.Amplifygen3EnvironmentWebSkewProtectionConfig {
	CookieMaxAgeSeconds: *f64,
	Status: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>*f64</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status">Status</a></code> | <code>*string</code> | Whether skew protection is enabled. |

---

##### `CookieMaxAgeSeconds`<sup>Optional</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```go
CookieMaxAgeSeconds *f64
```

- *Type:* *f64

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cookie_max_age_seconds Amplifygen3Environment#cookie_max_age_seconds}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status"></a>

```go
Status *string
```

- *Type:* *string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig">PutCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config">PutS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig">ResetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config">ResetS3Config</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCloudwatchLogsConfig` <a name="PutCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```go
func PutCloudwatchLogsConfig(value Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `PutS3Config` <a name="PutS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config"></a>

```go
func PutS3Config(value Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `ResetCloudwatchLogsConfig` <a name="ResetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```go
func ResetCloudwatchLogsConfig()
```

##### `ResetS3Config` <a name="ResetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config"></a>

```go
func ResetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput">CloudwatchLogsConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput">S3ConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `CloudwatchLogsConfigInput`<sup>Optional</sup> <a name="CloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```go
func CloudwatchLogsConfigInput() interface{}
```

- *Type:* interface{}

---

##### `S3ConfigInput`<sup>Optional</sup> <a name="S3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput"></a>

```go
func S3ConfigInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```go
func ResetBucketArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```go
func BucketArnInput() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentBackendDatabaseOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentBackendDatabaseOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentBackendDatabaseOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">ResetBackupRetentionDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">ResetMaxBackendCapacityUnits</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBackupRetentionDays` <a name="ResetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```go
func ResetBackupRetentionDays()
```

##### `ResetMaxBackendCapacityUnits` <a name="ResetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```go
func ResetMaxBackendCapacityUnits()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">BackupRetentionDaysInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">MaxBackendCapacityUnitsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BackupRetentionDaysInput`<sup>Optional</sup> <a name="BackupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```go
func BackupRetentionDaysInput() *f64
```

- *Type:* *f64

---

##### `MaxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="MaxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```go
func MaxBackendCapacityUnitsInput() *f64
```

- *Type:* *f64

---

##### `BackupRetentionDays`<sup>Required</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```go
func BackupRetentionDays() *f64
```

- *Type:* *f64

---

##### `MaxBackendCapacityUnits`<sup>Required</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```go
func MaxBackendCapacityUnits() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentBackendOutputReference <a name="Amplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentBackendOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentBackendOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase">PutDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig">PutDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth">ResetAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase">ResetDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig">ResetDatabaseLogConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDatabase` <a name="PutDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase"></a>

```go
func PutDatabase(value Amplifygen3EnvironmentBackendDatabase)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `PutDatabaseLogConfig` <a name="PutDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```go
func PutDatabaseLogConfig(value Amplifygen3EnvironmentBackendDatabaseLogConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `ResetAuth` <a name="ResetAuth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth"></a>

```go
func ResetAuth()
```

##### `ResetDatabase` <a name="ResetDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase"></a>

```go
func ResetDatabase()
```

##### `ResetDatabaseLogConfig` <a name="ResetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```go
func ResetDatabaseLogConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput">AuthInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput">DatabaseInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput">DatabaseLogConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth">Auth</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Database`<sup>Required</sup> <a name="Database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database"></a>

```go
func Database() Amplifygen3EnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `DatabaseLogConfig`<sup>Required</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```go
func DatabaseLogConfig() Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `AuthInput`<sup>Optional</sup> <a name="AuthInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput"></a>

```go
func AuthInput() *string
```

- *Type:* *string

---

##### `DatabaseInput`<sup>Optional</sup> <a name="DatabaseInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput"></a>

```go
func DatabaseInput() interface{}
```

- *Type:* interface{}

---

##### `DatabaseLogConfigInput`<sup>Optional</sup> <a name="DatabaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```go
func DatabaseLogConfigInput() interface{}
```

- *Type:* interface{}

---

##### `Auth`<sup>Required</sup> <a name="Auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```go
func Auth() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentEnvironmentVariablesList <a name="Amplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentEnvironmentVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) Amplifygen3EnvironmentEnvironmentVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```go
func Get(index *f64) Amplifygen3EnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentEnvironmentVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) Amplifygen3EnvironmentEnvironmentVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment">ResetComment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComment` <a name="ResetComment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```go
func ResetComment()
```

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```go
func ResetScope()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```go
func ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput">CommentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput">ScopeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">Comment</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CommentInput`<sup>Optional</sup> <a name="CommentInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```go
func CommentInput() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```go
func ScopeInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Comment`<sup>Required</sup> <a name="Comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```go
func Comment() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentGradualRolloutConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentGradualRolloutConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig">PutPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">ResetPresetConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPresetConfig` <a name="PutPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```go
func PutPresetConfig(value Amplifygen3EnvironmentGradualRolloutConfigPresetConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `ResetPresetConfig` <a name="ResetPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```go
func ResetPresetConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">PresetConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PresetConfig`<sup>Required</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```go
func PresetConfig() Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `PresetConfigInput`<sup>Optional</sup> <a name="PresetConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```go
func PresetConfigInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">ResetPreset</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPreset` <a name="ResetPreset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```go
func ResetPreset()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">PresetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">Preset</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PresetInput`<sup>Optional</sup> <a name="PresetInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```go
func PresetInput() *string
```

- *Type:* *string

---

##### `Preset`<sup>Required</sup> <a name="Preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```go
func Preset() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentNetworkConfigOutputReference <a name="Amplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentNetworkConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentNetworkConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">ResetBuildNetworkConnectorArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">ResetComputeNetworkConnectorArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBuildNetworkConnectorArn` <a name="ResetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```go
func ResetBuildNetworkConnectorArn()
```

##### `ResetComputeNetworkConnectorArn` <a name="ResetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```go
func ResetComputeNetworkConnectorArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">BuildNetworkConnectorArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">ComputeNetworkConnectorArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BuildNetworkConnectorArnInput`<sup>Optional</sup> <a name="BuildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```go
func BuildNetworkConnectorArnInput() *string
```

- *Type:* *string

---

##### `ComputeNetworkConnectorArnInput`<sup>Optional</sup> <a name="ComputeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```go
func ComputeNetworkConnectorArnInput() *string
```

- *Type:* *string

---

##### `BuildNetworkConnectorArn`<sup>Required</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```go
func BuildNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `ComputeNetworkConnectorArn`<sup>Required</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```go
func ComputeNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentSourceConfigGitSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentSourceConfigGitSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">ResetBranchMatchPatterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">ResetDeploymentTriggerEvents</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBranchMatchPatterns` <a name="ResetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```go
func ResetBranchMatchPatterns()
```

##### `ResetDeploymentTriggerEvents` <a name="ResetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```go
func ResetDeploymentTriggerEvents()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">BranchMatchPatternsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">DeploymentTriggerEventsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BranchMatchPatternsInput`<sup>Optional</sup> <a name="BranchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```go
func BranchMatchPatternsInput() *[]*string
```

- *Type:* *[]*string

---

##### `DeploymentTriggerEventsInput`<sup>Optional</sup> <a name="DeploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```go
func DeploymentTriggerEventsInput() *[]*string
```

- *Type:* *[]*string

---

##### `BranchMatchPatterns`<sup>Required</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```go
func BranchMatchPatterns() *[]*string
```

- *Type:* *[]*string

---

##### `DeploymentTriggerEvents`<sup>Required</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```go
func DeploymentTriggerEvents() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentSourceConfigOutputReference <a name="Amplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentSourceConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentSourceConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource">PutGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource">ResetGitSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitSource` <a name="PutGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource"></a>

```go
func PutGitSource(value Amplifygen3EnvironmentSourceConfigGitSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `ResetGitSource` <a name="ResetGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource"></a>

```go
func ResetGitSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput">GitSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitSource`<sup>Required</sup> <a name="GitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```go
func GitSource() Amplifygen3EnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `GitSourceInput`<sup>Optional</sup> <a name="GitSourceInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```go
func GitSourceInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentTagsList <a name="Amplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) Amplifygen3EnvironmentTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get"></a>

```go
func Get(index *f64) Amplifygen3EnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentTagsOutputReference <a name="Amplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) Amplifygen3EnvironmentTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">ResetLogGroupArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetLogGroupArn` <a name="ResetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```go
func ResetLogGroupArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```go
func ResetScope()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">LogGroupArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">ScopeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArnInput`<sup>Optional</sup> <a name="LogGroupArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```go
func LogGroupArnInput() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```go
func ScopeInput() *string
```

- *Type:* *string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWafLogConfigsList <a name="Amplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWafLogConfigsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) Amplifygen3EnvironmentWafLogConfigsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get"></a>

```go
func Get(index *f64) Amplifygen3EnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWafLogConfigsOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWafLogConfigsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) Amplifygen3EnvironmentWafLogConfigsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">PutCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config">PutS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">ResetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config">ResetS3Config</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCloudwatchLogsConfig` <a name="PutCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```go
func PutCloudwatchLogsConfig(value Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `PutS3Config` <a name="PutS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```go
func PutS3Config(value Amplifygen3EnvironmentWafLogConfigsS3Config)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `ResetCloudwatchLogsConfig` <a name="ResetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```go
func ResetCloudwatchLogsConfig()
```

##### `ResetS3Config` <a name="ResetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```go
func ResetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">CloudwatchLogsConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">S3ConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```go
func S3Config() Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `CloudwatchLogsConfigInput`<sup>Optional</sup> <a name="CloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```go
func CloudwatchLogsConfigInput() interface{}
```

- *Type:* interface{}

---

##### `S3ConfigInput`<sup>Optional</sup> <a name="S3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```go
func S3ConfigInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```go
func ResetBucketArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```go
func ResetScope()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">ScopeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```go
func BucketArnInput() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```go
func ScopeInput() *string
```

- *Type:* *string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebAccessLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebAccessLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">PutCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config">PutS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">ResetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config">ResetS3Config</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCloudwatchLogsConfig` <a name="PutCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```go
func PutCloudwatchLogsConfig(value Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `PutS3Config` <a name="PutS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```go
func PutS3Config(value Amplifygen3EnvironmentWebAccessLogConfigS3Config)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `ResetCloudwatchLogsConfig` <a name="ResetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```go
func ResetCloudwatchLogsConfig()
```

##### `ResetS3Config` <a name="ResetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```go
func ResetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">CloudwatchLogsConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">S3ConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `CloudwatchLogsConfigInput`<sup>Optional</sup> <a name="CloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```go
func CloudwatchLogsConfigInput() interface{}
```

- *Type:* interface{}

---

##### `S3ConfigInput`<sup>Optional</sup> <a name="S3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```go
func S3ConfigInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```go
func ResetBucketArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```go
func BucketArnInput() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">ResetRoutingMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRoutingMode` <a name="ResetRoutingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```go
func ResetRoutingMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">RoutingModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">RoutingMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RoutingModeInput`<sup>Optional</sup> <a name="RoutingModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```go
func RoutingModeInput() *string
```

- *Type:* *string

---

##### `RoutingMode`<sup>Required</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```go
func RoutingMode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebOutputReference <a name="Amplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig">PutAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig">PutEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig">PutSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig">ResetAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig">ResetEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig">ResetSkewProtectionConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAccessLogConfig` <a name="PutAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig"></a>

```go
func PutAccessLogConfig(value Amplifygen3EnvironmentWebAccessLogConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `PutEnvironmentAliasConfig` <a name="PutEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```go
func PutEnvironmentAliasConfig(value Amplifygen3EnvironmentWebEnvironmentAliasConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `PutSkewProtectionConfig` <a name="PutSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```go
func PutSkewProtectionConfig(value Amplifygen3EnvironmentWebSkewProtectionConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `ResetAccessLogConfig` <a name="ResetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig"></a>

```go
func ResetAccessLogConfig()
```

##### `ResetEnvironmentAliasConfig` <a name="ResetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```go
func ResetEnvironmentAliasConfig()
```

##### `ResetSkewProtectionConfig` <a name="ResetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```go
func ResetSkewProtectionConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput">AccessLogConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput">EnvironmentAliasConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput">SkewProtectionConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AccessLogConfig`<sup>Required</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```go
func AccessLogConfig() Amplifygen3EnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `EnvironmentAliasConfig`<sup>Required</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```go
func EnvironmentAliasConfig() Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `SkewProtectionConfig`<sup>Required</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```go
func SkewProtectionConfig() Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `AccessLogConfigInput`<sup>Optional</sup> <a name="AccessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```go
func AccessLogConfigInput() interface{}
```

- *Type:* interface{}

---

##### `EnvironmentAliasConfigInput`<sup>Optional</sup> <a name="EnvironmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```go
func EnvironmentAliasConfigInput() interface{}
```

- *Type:* interface{}

---

##### `SkewProtectionConfigInput`<sup>Optional</sup> <a name="SkewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```go
func SkewProtectionConfigInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/amplifygen3environment"

amplifygen3environment.NewAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">ResetCookieMaxAgeSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCookieMaxAgeSeconds` <a name="ResetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```go
func ResetCookieMaxAgeSeconds()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```go
func ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">CookieMaxAgeSecondsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="CookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```go
func CookieMaxAgeSecondsInput() *f64
```

- *Type:* *f64

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `CookieMaxAgeSeconds`<sup>Required</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```go
func CookieMaxAgeSeconds() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



