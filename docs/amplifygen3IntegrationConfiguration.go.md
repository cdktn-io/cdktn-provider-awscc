# `amplifygen3IntegrationConfiguration` Submodule <a name="`amplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3IntegrationConfiguration <a name="Amplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfiguration(scope Construct, id *string, config Amplifygen3IntegrationConfigurationConfig) Amplifygen3IntegrationConfiguration
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig">Amplifygen3IntegrationConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig">Amplifygen3IntegrationConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables">PutEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration">PutResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables">ResetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration">ResetResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables"></a>

```go
func PutEnvironmentVariables(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceConfiguration` <a name="PutResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration"></a>

```go
func PutResourceConfiguration(value Amplifygen3IntegrationConfigurationResourceConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables"></a>

```go
func ResetEnvironmentVariables()
```

##### `ResetResourceConfiguration` <a name="ResetResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration"></a>

```go
func ResetResourceConfiguration()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.Amplifygen3IntegrationConfiguration_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.Amplifygen3IntegrationConfiguration_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.Amplifygen3IntegrationConfiguration_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.Amplifygen3IntegrationConfiguration_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing Amplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn">IntegrationArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration">ResourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput">IntegrationNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput">IntegrationTypeIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput">ResourceConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName">IntegrationName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId">IntegrationTypeId</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```go
func EnvironmentVariables() Amplifygen3IntegrationConfigurationEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IntegrationArn`<sup>Required</sup> <a name="IntegrationArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn"></a>

```go
func IntegrationArn() *string
```

- *Type:* *string

---

##### `ResourceConfiguration`<sup>Required</sup> <a name="ResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```go
func ResourceConfiguration() Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags"></a>

```go
func Tags() Amplifygen3IntegrationConfigurationTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a>

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput"></a>

```go
func EnvironmentVariablesInput() interface{}
```

- *Type:* interface{}

---

##### `IntegrationNameInput`<sup>Optional</sup> <a name="IntegrationNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput"></a>

```go
func IntegrationNameInput() *string
```

- *Type:* *string

---

##### `IntegrationTypeIdInput`<sup>Optional</sup> <a name="IntegrationTypeIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput"></a>

```go
func IntegrationTypeIdInput() *string
```

- *Type:* *string

---

##### `ResourceConfigurationInput`<sup>Optional</sup> <a name="ResourceConfigurationInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput"></a>

```go
func ResourceConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `IntegrationName`<sup>Required</sup> <a name="IntegrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName"></a>

```go
func IntegrationName() *string
```

- *Type:* *string

---

##### `IntegrationTypeId`<sup>Required</sup> <a name="IntegrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```go
func IntegrationTypeId() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3IntegrationConfigurationConfig <a name="Amplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	IntegrationName: *string,
	IntegrationTypeId: *string,
	EnvironmentVariables: interface{},
	ResourceConfiguration: github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration,
	Tags: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName">IntegrationName</a></code> | <code>*string</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId">IntegrationTypeId</a></code> | <code>*string</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables">EnvironmentVariables</a></code> | <code>interface{}</code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration">ResourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags">Tags</a></code> | <code>interface{}</code> | The tags to apply to the integration configuration. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `IntegrationName`<sup>Required</sup> <a name="IntegrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName"></a>

```go
IntegrationName *string
```

- *Type:* *string

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `IntegrationTypeId`<sup>Required</sup> <a name="IntegrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId"></a>

```go
IntegrationTypeId *string
```

- *Type:* *string

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables"></a>

```go
EnvironmentVariables interface{}
```

- *Type:* interface{}

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `ResourceConfiguration`<sup>Optional</sup> <a name="ResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration"></a>

```go
ResourceConfiguration Amplifygen3IntegrationConfigurationResourceConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

### Amplifygen3IntegrationConfigurationEnvironmentVariables <a name="Amplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables {
	Key: *string,
	KeyOverride: *string,
	Type: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key">Key</a></code> | <code>*string</code> | The name of a variable the integration type provides. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride">KeyOverride</a></code> | <code>*string</code> | The name that connected apps see the variable as, in place of Key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type">Type</a></code> | <code>*string</code> | Whether a custom integration's variable value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value">Value</a></code> | <code>*string</code> | The value of a custom integration's variable. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key"></a>

```go
Key *string
```

- *Type:* *string

The name of a variable the integration type provides.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `KeyOverride`<sup>Optional</sup> <a name="KeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride"></a>

```go
KeyOverride *string
```

- *Type:* *string

The name that connected apps see the variable as, in place of Key.

Must differ from Key. Required for integration types other than custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override | Amplifygen3IntegrationConfiguration#key_override}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type"></a>

```go
Type *string
```

- *Type:* *string

Whether a custom integration's variable value is plaintext or sensitive.

Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type | Amplifygen3IntegrationConfiguration#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value of a custom integration's variable.

Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

### Amplifygen3IntegrationConfigurationResourceConfiguration <a name="Amplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration {
	Bedrock: github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock,
	Custom: github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom,
	Dsql: github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql,
	S3: github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock">Bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | An Amazon Bedrock model. Use with integration type aws:bedrock:model. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | A custom resource. Use with integration type custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql">Dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | An Aurora DSQL cluster. Use with integration type aws:dsql:cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | An Amazon S3 bucket. Use with integration type aws:s3:bucket. |

---

##### `Bedrock`<sup>Optional</sup> <a name="Bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock"></a>

```go
Bedrock Amplifygen3IntegrationConfigurationResourceConfigurationBedrock
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

##### `Custom`<sup>Optional</sup> <a name="Custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom"></a>

```go
Custom Amplifygen3IntegrationConfigurationResourceConfigurationCustom
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

##### `Dsql`<sup>Optional</sup> <a name="Dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql"></a>

```go
Dsql Amplifygen3IntegrationConfigurationResourceConfigurationDsql
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3"></a>

```go
S3 Amplifygen3IntegrationConfigurationResourceConfigurationS3
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock {
	ModelId: *string,
	RegionName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId">ModelId</a></code> | <code>*string</code> | The ID of the foundation model or system-defined inference profile. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName">RegionName</a></code> | <code>*string</code> | The Region that apps invoke Amazon Bedrock in. |

---

##### `ModelId`<sup>Optional</sup> <a name="ModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId"></a>

```go
ModelId *string
```

- *Type:* *string

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

##### `RegionName`<sup>Optional</sup> <a name="RegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName"></a>

```go
RegionName *string
```

- *Type:* *string

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom {
	ResourceArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn">ResourceArn</a></code> | <code>*string</code> | The ARN of the custom resource, when the target is ARN-addressable. |

---

##### `ResourceArn`<sup>Optional</sup> <a name="ResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn"></a>

```go
ResourceArn *string
```

- *Type:* *string

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql {
	ClusterArn: *string,
	DatabaseUser: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn">ClusterArn</a></code> | <code>*string</code> | The ARN of the Aurora DSQL cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser">DatabaseUser</a></code> | <code>*string</code> | The database user that apps connect as. |

---

##### `ClusterArn`<sup>Optional</sup> <a name="ClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn"></a>

```go
ClusterArn *string
```

- *Type:* *string

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

##### `DatabaseUser`<sup>Optional</sup> <a name="DatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser"></a>

```go
DatabaseUser *string
```

- *Type:* *string

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3 {
	BucketArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn">BucketArn</a></code> | <code>*string</code> | The ARN of the Amazon S3 bucket. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn"></a>

```go
BucketArn *string
```

- *Type:* *string

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

### Amplifygen3IntegrationConfigurationTags <a name="Amplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

&amplifygen3integrationconfiguration.Amplifygen3IntegrationConfigurationTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationEnvironmentVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) Amplifygen3IntegrationConfigurationEnvironmentVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```go
func Get(index *f64) Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride">ResetKeyOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetKeyOverride` <a name="ResetKeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride"></a>

```go
func ResetKeyOverride()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType"></a>

```go
func ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput">KeyOverrideInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">KeyOverride</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `KeyOverrideInput`<sup>Optional</sup> <a name="KeyOverrideInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput"></a>

```go
func KeyOverrideInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `KeyOverride`<sup>Required</sup> <a name="KeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```go
func KeyOverride() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId">ResetModelId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName">ResetRegionName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetModelId` <a name="ResetModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId"></a>

```go
func ResetModelId()
```

##### `ResetRegionName` <a name="ResetRegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName"></a>

```go
func ResetRegionName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput">ModelIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput">RegionNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">ModelId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">RegionName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModelIdInput`<sup>Optional</sup> <a name="ModelIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput"></a>

```go
func ModelIdInput() *string
```

- *Type:* *string

---

##### `RegionNameInput`<sup>Optional</sup> <a name="RegionNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput"></a>

```go
func RegionNameInput() *string
```

- *Type:* *string

---

##### `ModelId`<sup>Required</sup> <a name="ModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```go
func ModelId() *string
```

- *Type:* *string

---

##### `RegionName`<sup>Required</sup> <a name="RegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```go
func RegionName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn">ResetResourceArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceArn` <a name="ResetResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn"></a>

```go
func ResetResourceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput">ResourceArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">ResourceArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceArnInput`<sup>Optional</sup> <a name="ResourceArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput"></a>

```go
func ResourceArnInput() *string
```

- *Type:* *string

---

##### `ResourceArn`<sup>Required</sup> <a name="ResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```go
func ResourceArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn">ResetClusterArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser">ResetDatabaseUser</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetClusterArn` <a name="ResetClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn"></a>

```go
func ResetClusterArn()
```

##### `ResetDatabaseUser` <a name="ResetDatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser"></a>

```go
func ResetDatabaseUser()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput">ClusterArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput">DatabaseUserInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">ClusterArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">DatabaseUser</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ClusterArnInput`<sup>Optional</sup> <a name="ClusterArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput"></a>

```go
func ClusterArnInput() *string
```

- *Type:* *string

---

##### `DatabaseUserInput`<sup>Optional</sup> <a name="DatabaseUserInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput"></a>

```go
func DatabaseUserInput() *string
```

- *Type:* *string

---

##### `ClusterArn`<sup>Required</sup> <a name="ClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```go
func ClusterArn() *string
```

- *Type:* *string

---

##### `DatabaseUser`<sup>Required</sup> <a name="DatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```go
func DatabaseUser() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock">PutBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom">PutCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql">PutDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3">PutS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock">ResetBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom">ResetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql">ResetDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3">ResetS3</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBedrock` <a name="PutBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock"></a>

```go
func PutBedrock(value Amplifygen3IntegrationConfigurationResourceConfigurationBedrock)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `PutCustom` <a name="PutCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom"></a>

```go
func PutCustom(value Amplifygen3IntegrationConfigurationResourceConfigurationCustom)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `PutDsql` <a name="PutDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql"></a>

```go
func PutDsql(value Amplifygen3IntegrationConfigurationResourceConfigurationDsql)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `PutS3` <a name="PutS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3"></a>

```go
func PutS3(value Amplifygen3IntegrationConfigurationResourceConfigurationS3)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `ResetBedrock` <a name="ResetBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock"></a>

```go
func ResetBedrock()
```

##### `ResetCustom` <a name="ResetCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom"></a>

```go
func ResetCustom()
```

##### `ResetDsql` <a name="ResetDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql"></a>

```go
func ResetDsql()
```

##### `ResetS3` <a name="ResetS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3"></a>

```go
func ResetS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">Bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">Dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput">BedrockInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput">CustomInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput">DsqlInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input">S3Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Bedrock`<sup>Required</sup> <a name="Bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```go
func Bedrock() Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `Custom`<sup>Required</sup> <a name="Custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```go
func Custom() Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `Dsql`<sup>Required</sup> <a name="Dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```go
func Dsql() Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `S3`<sup>Required</sup> <a name="S3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```go
func S3() Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `BedrockInput`<sup>Optional</sup> <a name="BedrockInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput"></a>

```go
func BedrockInput() interface{}
```

- *Type:* interface{}

---

##### `CustomInput`<sup>Optional</sup> <a name="CustomInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput"></a>

```go
func CustomInput() interface{}
```

- *Type:* interface{}

---

##### `DsqlInput`<sup>Optional</sup> <a name="DsqlInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput"></a>

```go
func DsqlInput() interface{}
```

- *Type:* interface{}

---

##### `S3Input`<sup>Optional</sup> <a name="S3Input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input"></a>

```go
func S3Input() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn"></a>

```go
func ResetBucketArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput"></a>

```go
func BucketArnInput() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationTagsList <a name="Amplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) Amplifygen3IntegrationConfigurationTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get"></a>

```go
func Get(index *f64) Amplifygen3IntegrationConfigurationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### Amplifygen3IntegrationConfigurationTagsOutputReference <a name="Amplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/amplifygen3/v3/amplifygen3integrationconfiguration"

amplifygen3integrationconfiguration.NewAmplifygen3IntegrationConfigurationTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) Amplifygen3IntegrationConfigurationTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



