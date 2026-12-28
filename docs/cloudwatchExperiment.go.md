# `cloudwatchExperiment` Submodule <a name="`cloudwatchExperiment` Submodule" id="@cdktn/provider-awscc.cloudwatchExperiment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudwatchExperiment <a name="CloudwatchExperiment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment | awscc_cloudwatch_experiment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperiment(scope Construct, id *string, config CloudwatchExperimentConfig) CloudwatchExperiment
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig">CloudwatchExperimentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig">CloudwatchExperimentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig">PutExperimentConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget">PutTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutExperimentConfig` <a name="PutExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig"></a>

```go
func PutExperimentConfig(value CloudwatchExperimentExperimentConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTarget` <a name="PutTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget"></a>

```go
func PutTarget(value CloudwatchExperimentTarget)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName"></a>

```go
func ResetName()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.CloudwatchExperiment_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.CloudwatchExperiment_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.CloudwatchExperiment_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.CloudwatchExperiment_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the CloudwatchExperiment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing CloudwatchExperiment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the CloudwatchExperiment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig">ExperimentConfig</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId">ExperimentId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target">Target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput">ExperimentConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput">ExperimentTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput">TargetInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType">ExperimentType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `ExperimentConfig`<sup>Required</sup> <a name="ExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig"></a>

```go
func ExperimentConfig() CloudwatchExperimentExperimentConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a>

---

##### `ExperimentId`<sup>Required</sup> <a name="ExperimentId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId"></a>

```go
func ExperimentId() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags"></a>

```go
func Tags() CloudwatchExperimentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a>

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target"></a>

```go
func Target() CloudwatchExperimentTargetOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `ExperimentConfigInput`<sup>Optional</sup> <a name="ExperimentConfigInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput"></a>

```go
func ExperimentConfigInput() interface{}
```

- *Type:* interface{}

---

##### `ExperimentTypeInput`<sup>Optional</sup> <a name="ExperimentTypeInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput"></a>

```go
func ExperimentTypeInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput"></a>

```go
func TargetInput() interface{}
```

- *Type:* interface{}

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `ExperimentType`<sup>Required</sup> <a name="ExperimentType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType"></a>

```go
func ExperimentType() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### CloudwatchExperimentConfig <a name="CloudwatchExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	ExperimentConfig: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentExperimentConfig,
	ExperimentType: *string,
	Target: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentTarget,
	Description: *string,
	Name: *string,
	Tags: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig">ExperimentConfig</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType">ExperimentType</a></code> | <code>*string</code> | The type of the experiment, which determines what its runs test the target against. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target">Target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | The target that the experiment tests, including its service name, environment, and definition. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description">Description</a></code> | <code>*string</code> | A description of the experiment. Up to 1,024 characters, with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name">Name</a></code> | <code>*string</code> | The name of the experiment, 1 to 256 characters with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags">Tags</a></code> | <code>interface{}</code> | An array of key-value pairs to apply to this resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `ExperimentConfig`<sup>Required</sup> <a name="ExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig"></a>

```go
ExperimentConfig CloudwatchExperimentExperimentConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config | CloudwatchExperiment#experiment_config}

---

##### `ExperimentType`<sup>Required</sup> <a name="ExperimentType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType"></a>

```go
ExperimentType *string
```

- *Type:* *string

The type of the experiment, which determines what its runs test the target against.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type | CloudwatchExperiment#experiment_type}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target"></a>

```go
Target CloudwatchExperimentTarget
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

The target that the experiment tests, including its service name, environment, and definition.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target | CloudwatchExperiment#target}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description"></a>

```go
Description *string
```

- *Type:* *string

A description of the experiment. Up to 1,024 characters, with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description | CloudwatchExperiment#description}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the experiment, 1 to 256 characters with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags | CloudwatchExperiment#tags}

---

### CloudwatchExperimentExperimentConfig <a name="CloudwatchExperimentExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentExperimentConfig {
	Dataset: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset">Dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | Configuration for a DATASET experiment, whose runs test the target against a dataset's cases. |

---

##### `Dataset`<sup>Required</sup> <a name="Dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset"></a>

```go
Dataset CloudwatchExperimentExperimentConfigDataset
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset | CloudwatchExperiment#dataset}

---

### CloudwatchExperimentExperimentConfigDataset <a name="CloudwatchExperimentExperimentConfigDataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentExperimentConfigDataset {
	ExecutionRoleArn: *string,
	ResultsLogGroup: *string,
	CollectTraceStats: interface{},
	TraceLogGroups: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn">ExecutionRoleArn</a></code> | <code>*string</code> | The ARN of the IAM role that the service assumes to perform hosted runs and write run records. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup">ResultsLogGroup</a></code> | <code>*string</code> | The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats">CollectTraceStats</a></code> | <code>interface{}</code> | Whether to collect statistics from the target's spans after each run ends. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups">TraceLogGroups</a></code> | <code>*[]*string</code> | The log groups that contain the target's spans, if they are not in aws/spans. |

---

##### `ExecutionRoleArn`<sup>Required</sup> <a name="ExecutionRoleArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn"></a>

```go
ExecutionRoleArn *string
```

- *Type:* *string

The ARN of the IAM role that the service assumes to perform hosted runs and write run records.

The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn | CloudwatchExperiment#execution_role_arn}

---

##### `ResultsLogGroup`<sup>Required</sup> <a name="ResultsLogGroup" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup"></a>

```go
ResultsLogGroup *string
```

- *Type:* *string

The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/.

Each run writes to its own log stream in it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group | CloudwatchExperiment#results_log_group}

---

##### `CollectTraceStats`<sup>Optional</sup> <a name="CollectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats"></a>

```go
CollectTraceStats interface{}
```

- *Type:* interface{}

Whether to collect statistics from the target's spans after each run ends.

When true, the execution role needs telemetry query permissions, and the queries are billed to the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats | CloudwatchExperiment#collect_trace_stats}

---

##### `TraceLogGroups`<sup>Optional</sup> <a name="TraceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups"></a>

```go
TraceLogGroups *[]*string
```

- *Type:* *[]*string

The log groups that contain the target's spans, if they are not in aws/spans.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups | CloudwatchExperiment#trace_log_groups}

---

### CloudwatchExperimentTags <a name="CloudwatchExperimentTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#key | CloudwatchExperiment#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#value | CloudwatchExperiment#value}

---

### CloudwatchExperimentTarget <a name="CloudwatchExperimentTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentTarget {
	Definition: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentTargetDefinition,
	Environment: *string,
	ServiceName: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition">Definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | The kind of target and its identity. Cannot be changed after the experiment is created. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment">Environment</a></code> | <code>*string</code> | The environment the target runs in, for example beta or prod. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName">ServiceName</a></code> | <code>*string</code> | The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name">Name</a></code> | <code>*string</code> | A display name for the target. |

---

##### `Definition`<sup>Required</sup> <a name="Definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition"></a>

```go
Definition CloudwatchExperimentTargetDefinition
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

The kind of target and its identity. Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition | CloudwatchExperiment#definition}

---

##### `Environment`<sup>Required</sup> <a name="Environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment"></a>

```go
Environment *string
```

- *Type:* *string

The environment the target runs in, for example beta or prod.

Copied, with ServiceName, into every case and run record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment | CloudwatchExperiment#environment}

---

##### `ServiceName`<sup>Required</sup> <a name="ServiceName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName"></a>

```go
ServiceName *string
```

- *Type:* *string

The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name | CloudwatchExperiment#service_name}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name"></a>

```go
Name *string
```

- *Type:* *string

A display name for the target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

### CloudwatchExperimentTargetDefinition <a name="CloudwatchExperimentTargetDefinition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentTargetDefinition {
	AgentCoreRuntime: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime,
	Custom: *string,
	HttpsEndpoint: github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime">AgentCoreRuntime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | An AgentCore Runtime target. Each run specifies one of its endpoints. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom">Custom</a></code> | <code>*string</code> | Any other target, such as a prompt, a model, or a script. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint">HttpsEndpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | A service target reached over HTTPS. |

---

##### `AgentCoreRuntime`<sup>Optional</sup> <a name="AgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime"></a>

```go
AgentCoreRuntime CloudwatchExperimentTargetDefinitionAgentCoreRuntime
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

An AgentCore Runtime target. Each run specifies one of its endpoints.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime | CloudwatchExperiment#agent_core_runtime}

---

##### `Custom`<sup>Optional</sup> <a name="Custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom"></a>

```go
Custom *string
```

- *Type:* *string

Any other target, such as a prompt, a model, or a script.

Used by runs reported from your own code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom | CloudwatchExperiment#custom}

---

##### `HttpsEndpoint`<sup>Optional</sup> <a name="HttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint"></a>

```go
HttpsEndpoint CloudwatchExperimentTargetDefinitionHttpsEndpoint
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

A service target reached over HTTPS.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint | CloudwatchExperiment#https_endpoint}

---

### CloudwatchExperimentTargetDefinitionAgentCoreRuntime <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime {
	RuntimeArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn">RuntimeArn</a></code> | <code>*string</code> | The ARN of the AgentCore Runtime. |

---

##### `RuntimeArn`<sup>Optional</sup> <a name="RuntimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn"></a>

```go
RuntimeArn *string
```

- *Type:* *string

The ARN of the AgentCore Runtime.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn | CloudwatchExperiment#runtime_arn}

---

### CloudwatchExperimentTargetDefinitionHttpsEndpoint <a name="CloudwatchExperimentTargetDefinitionHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

&cloudwatchexperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint {
	BaseUrl: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl">BaseUrl</a></code> | <code>*string</code> | The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment. |

---

##### `BaseUrl`<sup>Optional</sup> <a name="BaseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl"></a>

```go
BaseUrl *string
```

- *Type:* *string

The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url | CloudwatchExperiment#base_url}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudwatchExperimentExperimentConfigDatasetOutputReference <a name="CloudwatchExperimentExperimentConfigDatasetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentExperimentConfigDatasetOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentExperimentConfigDatasetOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats">ResetCollectTraceStats</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups">ResetTraceLogGroups</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCollectTraceStats` <a name="ResetCollectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats"></a>

```go
func ResetCollectTraceStats()
```

##### `ResetTraceLogGroups` <a name="ResetTraceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups"></a>

```go
func ResetTraceLogGroups()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput">CollectTraceStatsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput">ExecutionRoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput">ResultsLogGroupInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput">TraceLogGroupsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats">CollectTraceStats</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn">ExecutionRoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup">ResultsLogGroup</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups">TraceLogGroups</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CollectTraceStatsInput`<sup>Optional</sup> <a name="CollectTraceStatsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput"></a>

```go
func CollectTraceStatsInput() interface{}
```

- *Type:* interface{}

---

##### `ExecutionRoleArnInput`<sup>Optional</sup> <a name="ExecutionRoleArnInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput"></a>

```go
func ExecutionRoleArnInput() *string
```

- *Type:* *string

---

##### `ResultsLogGroupInput`<sup>Optional</sup> <a name="ResultsLogGroupInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput"></a>

```go
func ResultsLogGroupInput() *string
```

- *Type:* *string

---

##### `TraceLogGroupsInput`<sup>Optional</sup> <a name="TraceLogGroupsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput"></a>

```go
func TraceLogGroupsInput() *[]*string
```

- *Type:* *[]*string

---

##### `CollectTraceStats`<sup>Required</sup> <a name="CollectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats"></a>

```go
func CollectTraceStats() interface{}
```

- *Type:* interface{}

---

##### `ExecutionRoleArn`<sup>Required</sup> <a name="ExecutionRoleArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn"></a>

```go
func ExecutionRoleArn() *string
```

- *Type:* *string

---

##### `ResultsLogGroup`<sup>Required</sup> <a name="ResultsLogGroup" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup"></a>

```go
func ResultsLogGroup() *string
```

- *Type:* *string

---

##### `TraceLogGroups`<sup>Required</sup> <a name="TraceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups"></a>

```go
func TraceLogGroups() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentExperimentConfigOutputReference <a name="CloudwatchExperimentExperimentConfigOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentExperimentConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentExperimentConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset">PutDataset</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDataset` <a name="PutDataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset"></a>

```go
func PutDataset(value CloudwatchExperimentExperimentConfigDataset)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset">Dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput">DatasetInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Dataset`<sup>Required</sup> <a name="Dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset"></a>

```go
func Dataset() CloudwatchExperimentExperimentConfigDatasetOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a>

---

##### `DatasetInput`<sup>Optional</sup> <a name="DatasetInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput"></a>

```go
func DatasetInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTagsList <a name="CloudwatchExperimentTagsList" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CloudwatchExperimentTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get"></a>

```go
func Get(index *f64) CloudwatchExperimentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTagsOutputReference <a name="CloudwatchExperimentTagsOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CloudwatchExperimentTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn">ResetRuntimeArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRuntimeArn` <a name="ResetRuntimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn"></a>

```go
func ResetRuntimeArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput">RuntimeArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn">RuntimeArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RuntimeArnInput`<sup>Optional</sup> <a name="RuntimeArnInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput"></a>

```go
func RuntimeArnInput() *string
```

- *Type:* *string

---

##### `RuntimeArn`<sup>Required</sup> <a name="RuntimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn"></a>

```go
func RuntimeArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference <a name="CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl">ResetBaseUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBaseUrl` <a name="ResetBaseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl"></a>

```go
func ResetBaseUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput">BaseUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl">BaseUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BaseUrlInput`<sup>Optional</sup> <a name="BaseUrlInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput"></a>

```go
func BaseUrlInput() *string
```

- *Type:* *string

---

##### `BaseUrl`<sup>Required</sup> <a name="BaseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl"></a>

```go
func BaseUrl() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTargetDefinitionOutputReference <a name="CloudwatchExperimentTargetDefinitionOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTargetDefinitionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentTargetDefinitionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime">PutAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint">PutHttpsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime">ResetAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom">ResetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint">ResetHttpsEndpoint</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAgentCoreRuntime` <a name="PutAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime"></a>

```go
func PutAgentCoreRuntime(value CloudwatchExperimentTargetDefinitionAgentCoreRuntime)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---

##### `PutHttpsEndpoint` <a name="PutHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint"></a>

```go
func PutHttpsEndpoint(value CloudwatchExperimentTargetDefinitionHttpsEndpoint)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---

##### `ResetAgentCoreRuntime` <a name="ResetAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime"></a>

```go
func ResetAgentCoreRuntime()
```

##### `ResetCustom` <a name="ResetCustom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom"></a>

```go
func ResetCustom()
```

##### `ResetHttpsEndpoint` <a name="ResetHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint"></a>

```go
func ResetHttpsEndpoint()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime">AgentCoreRuntime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint">HttpsEndpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput">AgentCoreRuntimeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput">CustomInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput">HttpsEndpointInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom">Custom</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AgentCoreRuntime`<sup>Required</sup> <a name="AgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime"></a>

```go
func AgentCoreRuntime() CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a>

---

##### `HttpsEndpoint`<sup>Required</sup> <a name="HttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint"></a>

```go
func HttpsEndpoint() CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a>

---

##### `AgentCoreRuntimeInput`<sup>Optional</sup> <a name="AgentCoreRuntimeInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput"></a>

```go
func AgentCoreRuntimeInput() interface{}
```

- *Type:* interface{}

---

##### `CustomInput`<sup>Optional</sup> <a name="CustomInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput"></a>

```go
func CustomInput() *string
```

- *Type:* *string

---

##### `HttpsEndpointInput`<sup>Optional</sup> <a name="HttpsEndpointInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput"></a>

```go
func HttpsEndpointInput() interface{}
```

- *Type:* interface{}

---

##### `Custom`<sup>Required</sup> <a name="Custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom"></a>

```go
func Custom() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CloudwatchExperimentTargetOutputReference <a name="CloudwatchExperimentTargetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudwatch/v3/cloudwatchexperiment"

cloudwatchexperiment.NewCloudwatchExperimentTargetOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CloudwatchExperimentTargetOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition">PutDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDefinition` <a name="PutDefinition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition"></a>

```go
func PutDefinition(value CloudwatchExperimentTargetDefinition)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition">Definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput">DefinitionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput">EnvironmentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput">ServiceNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment">Environment</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName">ServiceName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Definition`<sup>Required</sup> <a name="Definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition"></a>

```go
func Definition() CloudwatchExperimentTargetDefinitionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a>

---

##### `DefinitionInput`<sup>Optional</sup> <a name="DefinitionInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput"></a>

```go
func DefinitionInput() interface{}
```

- *Type:* interface{}

---

##### `EnvironmentInput`<sup>Optional</sup> <a name="EnvironmentInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput"></a>

```go
func EnvironmentInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ServiceNameInput`<sup>Optional</sup> <a name="ServiceNameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput"></a>

```go
func ServiceNameInput() *string
```

- *Type:* *string

---

##### `Environment`<sup>Required</sup> <a name="Environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment"></a>

```go
func Environment() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ServiceName`<sup>Required</sup> <a name="ServiceName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName"></a>

```go
func ServiceName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



