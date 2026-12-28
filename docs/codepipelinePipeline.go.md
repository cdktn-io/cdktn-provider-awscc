# `codepipelinePipeline` Submodule <a name="`codepipelinePipeline` Submodule" id="@cdktn/provider-awscc.codepipelinePipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CodepipelinePipeline <a name="CodepipelinePipeline" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline | awscc_codepipeline_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipeline(scope Construct, id *string, config CodepipelinePipelineConfig) CodepipelinePipeline
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig">CodepipelinePipelineConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig">CodepipelinePipelineConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore">PutArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores">PutArtifactStores</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions">PutDisableInboundStageTransitions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages">PutStages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers">PutTriggers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables">PutVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStore">ResetArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStores">ResetArtifactStores</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetDisableInboundStageTransitions">ResetDisableInboundStageTransitions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetExecutionMode">ResetExecutionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetPipelineType">ResetPipelineType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetRestartExecutionOnUpdate">ResetRestartExecutionOnUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTriggers">ResetTriggers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetVariables">ResetVariables</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutArtifactStore` <a name="PutArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore"></a>

```go
func PutArtifactStore(value CodepipelinePipelineArtifactStore)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---

##### `PutArtifactStores` <a name="PutArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores"></a>

```go
func PutArtifactStores(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores.parameter.value"></a>

- *Type:* interface{}

---

##### `PutDisableInboundStageTransitions` <a name="PutDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions"></a>

```go
func PutDisableInboundStageTransitions(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions.parameter.value"></a>

- *Type:* interface{}

---

##### `PutStages` <a name="PutStages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages"></a>

```go
func PutStages(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTriggers` <a name="PutTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers"></a>

```go
func PutTriggers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers.parameter.value"></a>

- *Type:* interface{}

---

##### `PutVariables` <a name="PutVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables"></a>

```go
func PutVariables(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetArtifactStore` <a name="ResetArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStore"></a>

```go
func ResetArtifactStore()
```

##### `ResetArtifactStores` <a name="ResetArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStores"></a>

```go
func ResetArtifactStores()
```

##### `ResetDisableInboundStageTransitions` <a name="ResetDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetDisableInboundStageTransitions"></a>

```go
func ResetDisableInboundStageTransitions()
```

##### `ResetExecutionMode` <a name="ResetExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetExecutionMode"></a>

```go
func ResetExecutionMode()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetName"></a>

```go
func ResetName()
```

##### `ResetPipelineType` <a name="ResetPipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetPipelineType"></a>

```go
func ResetPipelineType()
```

##### `ResetRestartExecutionOnUpdate` <a name="ResetRestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetRestartExecutionOnUpdate"></a>

```go
func ResetRestartExecutionOnUpdate()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTriggers` <a name="ResetTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTriggers"></a>

```go
func ResetTriggers()
```

##### `ResetVariables` <a name="ResetVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetVariables"></a>

```go
func ResetVariables()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a CodepipelinePipeline resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.CodepipelinePipeline_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.CodepipelinePipeline_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.CodepipelinePipeline_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.CodepipelinePipeline_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a CodepipelinePipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the CodepipelinePipeline to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing CodepipelinePipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the CodepipelinePipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores">ArtifactStores</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions">DisableInboundStageTransitions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages">Stages</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers">Triggers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables">Variables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version">Version</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput">ArtifactStoreInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput">ArtifactStoresInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput">DisableInboundStageTransitionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput">ExecutionModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput">PipelineTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput">RestartExecutionOnUpdateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput">RoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput">StagesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput">TriggersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput">VariablesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode">ExecutionMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType">PipelineType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate">RestartExecutionOnUpdate</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn">RoleArn</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `ArtifactStore`<sup>Required</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore"></a>

```go
func ArtifactStore() CodepipelinePipelineArtifactStoreOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `ArtifactStores`<sup>Required</sup> <a name="ArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores"></a>

```go
func ArtifactStores() CodepipelinePipelineArtifactStoresList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a>

---

##### `DisableInboundStageTransitions`<sup>Required</sup> <a name="DisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions"></a>

```go
func DisableInboundStageTransitions() CodepipelinePipelineDisableInboundStageTransitionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Stages`<sup>Required</sup> <a name="Stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages"></a>

```go
func Stages() CodepipelinePipelineStagesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags"></a>

```go
func Tags() CodepipelinePipelineTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a>

---

##### `Triggers`<sup>Required</sup> <a name="Triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers"></a>

```go
func Triggers() CodepipelinePipelineTriggersList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a>

---

##### `Variables`<sup>Required</sup> <a name="Variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables"></a>

```go
func Variables() CodepipelinePipelineVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a>

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version"></a>

```go
func Version() *string
```

- *Type:* *string

---

##### `ArtifactStoreInput`<sup>Optional</sup> <a name="ArtifactStoreInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput"></a>

```go
func ArtifactStoreInput() interface{}
```

- *Type:* interface{}

---

##### `ArtifactStoresInput`<sup>Optional</sup> <a name="ArtifactStoresInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput"></a>

```go
func ArtifactStoresInput() interface{}
```

- *Type:* interface{}

---

##### `DisableInboundStageTransitionsInput`<sup>Optional</sup> <a name="DisableInboundStageTransitionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput"></a>

```go
func DisableInboundStageTransitionsInput() interface{}
```

- *Type:* interface{}

---

##### `ExecutionModeInput`<sup>Optional</sup> <a name="ExecutionModeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput"></a>

```go
func ExecutionModeInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `PipelineTypeInput`<sup>Optional</sup> <a name="PipelineTypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput"></a>

```go
func PipelineTypeInput() *string
```

- *Type:* *string

---

##### `RestartExecutionOnUpdateInput`<sup>Optional</sup> <a name="RestartExecutionOnUpdateInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput"></a>

```go
func RestartExecutionOnUpdateInput() interface{}
```

- *Type:* interface{}

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput"></a>

```go
func RoleArnInput() *string
```

- *Type:* *string

---

##### `StagesInput`<sup>Optional</sup> <a name="StagesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput"></a>

```go
func StagesInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `TriggersInput`<sup>Optional</sup> <a name="TriggersInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput"></a>

```go
func TriggersInput() interface{}
```

- *Type:* interface{}

---

##### `VariablesInput`<sup>Optional</sup> <a name="VariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput"></a>

```go
func VariablesInput() interface{}
```

- *Type:* interface{}

---

##### `ExecutionMode`<sup>Required</sup> <a name="ExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode"></a>

```go
func ExecutionMode() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `PipelineType`<sup>Required</sup> <a name="PipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType"></a>

```go
func PipelineType() *string
```

- *Type:* *string

---

##### `RestartExecutionOnUpdate`<sup>Required</sup> <a name="RestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate"></a>

```go
func RestartExecutionOnUpdate() interface{}
```

- *Type:* interface{}

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn"></a>

```go
func RoleArn() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### CodepipelinePipelineArtifactStore <a name="CodepipelinePipelineArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineArtifactStore {
	EncryptionKey: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey,
	Location: *string,
	Type: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location">Location</a></code> | <code>*string</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type">Type</a></code> | <code>*string</code> | The type of the artifact store, such as S3. |

---

##### `EncryptionKey`<sup>Optional</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey"></a>

```go
EncryptionKey CodepipelinePipelineArtifactStoreEncryptionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location"></a>

```go
Location *string
```

- *Type:* *string

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineArtifactStoreEncryptionKey {
	Id: *string,
	Type: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id">Id</a></code> | <code>*string</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type">Type</a></code> | <code>*string</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id"></a>

```go
Id *string
```

- *Type:* *string

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStores <a name="CodepipelinePipelineArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineArtifactStores {
	ArtifactStore: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore,
	Region: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region">Region</a></code> | <code>*string</code> | The action declaration's AWS Region, such as us-east-1. |

---

##### `ArtifactStore`<sup>Optional</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore"></a>

```go
ArtifactStore CodepipelinePipelineArtifactStoresArtifactStore
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region"></a>

```go
Region *string
```

- *Type:* *string

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

### CodepipelinePipelineArtifactStoresArtifactStore <a name="CodepipelinePipelineArtifactStoresArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineArtifactStoresArtifactStore {
	EncryptionKey: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey,
	Location: *string,
	Type: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location">Location</a></code> | <code>*string</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type">Type</a></code> | <code>*string</code> | The type of the artifact store, such as S3. |

---

##### `EncryptionKey`<sup>Optional</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey"></a>

```go
EncryptionKey CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location"></a>

```go
Location *string
```

- *Type:* *string

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey {
	Id: *string,
	Type: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id">Id</a></code> | <code>*string</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type">Type</a></code> | <code>*string</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id"></a>

```go
Id *string
```

- *Type:* *string

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineConfig <a name="CodepipelinePipelineConfig" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	RoleArn: *string,
	Stages: interface{},
	ArtifactStore: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineArtifactStore,
	ArtifactStores: interface{},
	DisableInboundStageTransitions: interface{},
	ExecutionMode: *string,
	Name: *string,
	PipelineType: *string,
	RestartExecutionOnUpdate: interface{},
	Tags: interface{},
	Triggers: interface{},
	Variables: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn">RoleArn</a></code> | <code>*string</code> | The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages">Stages</a></code> | <code>interface{}</code> | Represents information about a stage and its definition. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores">ArtifactStores</a></code> | <code>interface{}</code> | A mapping of artifactStore objects and their corresponding AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions">DisableInboundStageTransitions</a></code> | <code>interface{}</code> | Represents the input of a DisableStageTransition action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode">ExecutionMode</a></code> | <code>*string</code> | The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name">Name</a></code> | <code>*string</code> | The name of the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType">PipelineType</a></code> | <code>*string</code> | CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate">RestartExecutionOnUpdate</a></code> | <code>interface{}</code> | Indicates whether to rerun the CodePipeline pipeline after you update it. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags">Tags</a></code> | <code>interface{}</code> | Specifies the tags applied to the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers">Triggers</a></code> | <code>interface{}</code> | The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables">Variables</a></code> | <code>interface{}</code> | A list that defines the pipeline variables for a pipeline resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `Stages`<sup>Required</sup> <a name="Stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages"></a>

```go
Stages interface{}
```

- *Type:* interface{}

Represents information about a stage and its definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stages | CodepipelinePipeline#stages}

---

##### `ArtifactStore`<sup>Optional</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore"></a>

```go
ArtifactStore CodepipelinePipelineArtifactStore
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `ArtifactStores`<sup>Optional</sup> <a name="ArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores"></a>

```go
ArtifactStores interface{}
```

- *Type:* interface{}

A mapping of artifactStore objects and their corresponding AWS Regions.

There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_stores | CodepipelinePipeline#artifact_stores}

---

##### `DisableInboundStageTransitions`<sup>Optional</sup> <a name="DisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions"></a>

```go
DisableInboundStageTransitions interface{}
```

- *Type:* interface{}

Represents the input of a DisableStageTransition action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#disable_inbound_stage_transitions | CodepipelinePipeline#disable_inbound_stage_transitions}

---

##### `ExecutionMode`<sup>Optional</sup> <a name="ExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode"></a>

```go
ExecutionMode *string
```

- *Type:* *string

The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#execution_mode | CodepipelinePipeline#execution_mode}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `PipelineType`<sup>Optional</sup> <a name="PipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType"></a>

```go
PipelineType *string
```

- *Type:* *string

CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pipeline_type | CodepipelinePipeline#pipeline_type}

---

##### `RestartExecutionOnUpdate`<sup>Optional</sup> <a name="RestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate"></a>

```go
RestartExecutionOnUpdate interface{}
```

- *Type:* interface{}

Indicates whether to rerun the CodePipeline pipeline after you update it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#restart_execution_on_update | CodepipelinePipeline#restart_execution_on_update}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

Specifies the tags applied to the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

##### `Triggers`<sup>Optional</sup> <a name="Triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers"></a>

```go
Triggers interface{}
```

- *Type:* interface{}

The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#triggers | CodepipelinePipeline#triggers}

---

##### `Variables`<sup>Optional</sup> <a name="Variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables"></a>

```go
Variables interface{}
```

- *Type:* interface{}

A list that defines the pipeline variables for a pipeline resource.

Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9@-_]+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#variables | CodepipelinePipeline#variables}

---

### CodepipelinePipelineDisableInboundStageTransitions <a name="CodepipelinePipelineDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineDisableInboundStageTransitions {
	Reason: *string,
	StageName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason">Reason</a></code> | <code>*string</code> | The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName">StageName</a></code> | <code>*string</code> | The name of the stage where you want to disable the inbound or outbound transition of artifacts. |

---

##### `Reason`<sup>Optional</sup> <a name="Reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason"></a>

```go
Reason *string
```

- *Type:* *string

The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests.

This message is displayed in the pipeline console UI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#reason | CodepipelinePipeline#reason}

---

##### `StageName`<sup>Optional</sup> <a name="StageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName"></a>

```go
StageName *string
```

- *Type:* *string

The name of the stage where you want to disable the inbound or outbound transition of artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stage_name | CodepipelinePipeline#stage_name}

---

### CodepipelinePipelineStages <a name="CodepipelinePipelineStages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStages {
	Actions: interface{},
	Name: *string,
	BeforeEntry: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry,
	Blockers: interface{},
	OnFailure: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesOnFailure,
	OnSuccess: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions">Actions</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions \| CodepipelinePipeline#actions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name">Name</a></code> | <code>*string</code> | The name of the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry">BeforeEntry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a></code> | The method to use before stage runs. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers">Blockers</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers \| CodepipelinePipeline#blockers}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure">OnFailure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | The method to use when a stage has not completed successfully. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess">OnSuccess</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | The method to use when a stage has completed successfully. |

---

##### `Actions`<sup>Required</sup> <a name="Actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions"></a>

```go
Actions interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions | CodepipelinePipeline#actions}.

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `BeforeEntry`<sup>Optional</sup> <a name="BeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry"></a>

```go
BeforeEntry CodepipelinePipelineStagesBeforeEntry
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

The method to use before stage runs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#before_entry | CodepipelinePipeline#before_entry}

---

##### `Blockers`<sup>Optional</sup> <a name="Blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers"></a>

```go
Blockers interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers | CodepipelinePipeline#blockers}.

---

##### `OnFailure`<sup>Optional</sup> <a name="OnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure"></a>

```go
OnFailure CodepipelinePipelineStagesOnFailure
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

The method to use when a stage has not completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_failure | CodepipelinePipeline#on_failure}

---

##### `OnSuccess`<sup>Optional</sup> <a name="OnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess"></a>

```go
OnSuccess CodepipelinePipelineStagesOnSuccess
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

The method to use when a stage has completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_success | CodepipelinePipeline#on_success}

---

### CodepipelinePipelineStagesActions <a name="CodepipelinePipelineStagesActions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesActions {
	ActionTypeId: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId,
	Name: *string,
	Commands: *[]*string,
	Configuration: *string,
	EnvironmentVariables: interface{},
	InputArtifacts: interface{},
	Namespace: *string,
	OutputArtifacts: interface{},
	OutputVariables: *[]*string,
	Region: *string,
	RoleArn: *string,
	RunOrder: *f64,
	TimeoutInMinutes: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId">ActionTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | Represents information about an action type. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name">Name</a></code> | <code>*string</code> | The action declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands">Commands</a></code> | <code>*[]*string</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration">Configuration</a></code> | <code>*string</code> | The action's configuration. These are key-value pairs that specify input values for an action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables">EnvironmentVariables</a></code> | <code>interface{}</code> | The list of environment variables that are input to a compute based action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts">InputArtifacts</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace">Namespace</a></code> | <code>*string</code> | The variable namespace associated with the action. All variables produced as output by this action fall under this namespace. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts">OutputArtifacts</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts \| CodepipelinePipeline#output_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables">OutputVariables</a></code> | <code>*[]*string</code> | The list of variables that are to be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region">Region</a></code> | <code>*string</code> | The action declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn">RoleArn</a></code> | <code>*string</code> | The ARN of the IAM service role that performs the declared action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder">RunOrder</a></code> | <code>*f64</code> | The order in which actions are run. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes">TimeoutInMinutes</a></code> | <code>*f64</code> | A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType. |

---

##### `ActionTypeId`<sup>Required</sup> <a name="ActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId"></a>

```go
ActionTypeId CodepipelinePipelineStagesActionsActionTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

Represents information about an action type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#action_type_id | CodepipelinePipeline#action_type_id}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name"></a>

```go
Name *string
```

- *Type:* *string

The action declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands"></a>

```go
Commands *[]*string
```

- *Type:* *[]*string

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration"></a>

```go
Configuration *string
```

- *Type:* *string

The action's configuration. These are key-value pairs that specify input values for an action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables"></a>

```go
EnvironmentVariables interface{}
```

- *Type:* interface{}

The list of environment variables that are input to a compute based action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#environment_variables | CodepipelinePipeline#environment_variables}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts"></a>

```go
InputArtifacts interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Namespace`<sup>Optional</sup> <a name="Namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace"></a>

```go
Namespace *string
```

- *Type:* *string

The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#namespace | CodepipelinePipeline#namespace}

---

##### `OutputArtifacts`<sup>Optional</sup> <a name="OutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts"></a>

```go
OutputArtifacts interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts | CodepipelinePipeline#output_artifacts}.

---

##### `OutputVariables`<sup>Optional</sup> <a name="OutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables"></a>

```go
OutputVariables *[]*string
```

- *Type:* *[]*string

The list of variables that are to be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_variables | CodepipelinePipeline#output_variables}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region"></a>

```go
Region *string
```

- *Type:* *string

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

The ARN of the IAM service role that performs the declared action.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RunOrder`<sup>Optional</sup> <a name="RunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder"></a>

```go
RunOrder *f64
```

- *Type:* *f64

The order in which actions are run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#run_order | CodepipelinePipeline#run_order}

---

##### `TimeoutInMinutes`<sup>Optional</sup> <a name="TimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes"></a>

```go
TimeoutInMinutes *f64
```

- *Type:* *f64

A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#timeout_in_minutes | CodepipelinePipeline#timeout_in_minutes}

---

### CodepipelinePipelineStagesActionsActionTypeId <a name="CodepipelinePipelineStagesActionsActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesActionsActionTypeId {
	Category: *string,
	Owner: *string,
	Provider: *string,
	Version: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category">Category</a></code> | <code>*string</code> | A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner">Owner</a></code> | <code>*string</code> | The creator of the action being called. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider">Provider</a></code> | <code>*string</code> | The provider of the service being called by the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version">Version</a></code> | <code>*string</code> | A string that describes the action version. |

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category"></a>

```go
Category *string
```

- *Type:* *string

A category defines what kind of action can be taken in the stage, and constrains the provider type for the action.

Valid categories are limited to one of the values below.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner"></a>

```go
Owner *string
```

- *Type:* *string

The creator of the action being called.

There are three valid values for the Owner field in the action category section within your pipeline structure: AWS, ThirdParty, and Custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

The provider of the service being called by the action.

Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as CodeDeploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version"></a>

```go
Version *string
```

- *Type:* *string

A string that describes the action version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesActionsEnvironmentVariables <a name="CodepipelinePipelineStagesActionsEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesActionsEnvironmentVariables {
	Name: *string,
	Type: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name">Name</a></code> | <code>*string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type">Type</a></code> | <code>*string</code> | The type of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value">Value</a></code> | <code>*string</code> | The value of the environment variable. |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineStagesActionsInputArtifacts <a name="CodepipelinePipelineStagesActionsInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesActionsInputArtifacts {
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name">Name</a></code> | <code>*string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesActionsOutputArtifacts <a name="CodepipelinePipelineStagesActionsOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesActionsOutputArtifacts {
	Files: *[]*string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files">Files</a></code> | <code>*[]*string</code> | The files that you want to associate with the output artifact that will be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name">Name</a></code> | <code>*string</code> | The name of the output of an artifact, such as "My App". |

---

##### `Files`<sup>Optional</sup> <a name="Files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files"></a>

```go
Files *[]*string
```

- *Type:* *[]*string

The files that you want to associate with the output artifact that will be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#files | CodepipelinePipeline#files}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the output of an artifact, such as "My App".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntry <a name="CodepipelinePipelineStagesBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBeforeEntry {
	Conditions: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions">Conditions</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions"></a>

```go
Conditions interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesBeforeEntryConditions <a name="CodepipelinePipelineStagesBeforeEntryConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBeforeEntryConditions {
	Result: *string,
	Rules: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result">Result</a></code> | <code>*string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules">Rules</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result"></a>

```go
Result *string
```

- *Type:* *string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules"></a>

```go
Rules interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesBeforeEntryConditionsRules <a name="CodepipelinePipelineStagesBeforeEntryConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules {
	Commands: *[]*string,
	Configuration: *string,
	InputArtifacts: interface{},
	Name: *string,
	Region: *string,
	RoleArn: *string,
	RuleTypeId: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands">Commands</a></code> | <code>*[]*string</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration">Configuration</a></code> | <code>*string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name">Name</a></code> | <code>*string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region">Region</a></code> | <code>*string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn">RoleArn</a></code> | <code>*string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands"></a>

```go
Commands *[]*string
```

- *Type:* *[]*string

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration"></a>

```go
Configuration *string
```

- *Type:* *string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts"></a>

```go
InputArtifacts interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name"></a>

```go
Name *string
```

- *Type:* *string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region"></a>

```go
Region *string
```

- *Type:* *string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId"></a>

```go
RuleTypeId CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts {
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>*string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId {
	Category: *string,
	Owner: *string,
	Provider: *string,
	Version: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>*string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>*string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>*string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>*string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category"></a>

```go
Category *string
```

- *Type:* *string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner"></a>

```go
Owner *string
```

- *Type:* *string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version"></a>

```go
Version *string
```

- *Type:* *string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesBlockers <a name="CodepipelinePipelineStagesBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesBlockers {
	Name: *string,
	Type: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name">Name</a></code> | <code>*string</code> | Reserved for future use. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type">Type</a></code> | <code>*string</code> | Reserved for future use. |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name"></a>

```go
Name *string
```

- *Type:* *string

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type"></a>

```go
Type *string
```

- *Type:* *string

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineStagesOnFailure <a name="CodepipelinePipelineStagesOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailure {
	Conditions: interface{},
	Result: *string,
	RetryConfiguration: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions">Conditions</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result">Result</a></code> | <code>*string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration">RetryConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | The configuration that specifies the retry configuration for a stage. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions"></a>

```go
Conditions interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result"></a>

```go
Result *string
```

- *Type:* *string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `RetryConfiguration`<sup>Optional</sup> <a name="RetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration"></a>

```go
RetryConfiguration CodepipelinePipelineStagesOnFailureRetryConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

The configuration that specifies the retry configuration for a stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_configuration | CodepipelinePipeline#retry_configuration}

---

### CodepipelinePipelineStagesOnFailureConditions <a name="CodepipelinePipelineStagesOnFailureConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailureConditions {
	Result: *string,
	Rules: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result">Result</a></code> | <code>*string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules">Rules</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result"></a>

```go
Result *string
```

- *Type:* *string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules"></a>

```go
Rules interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnFailureConditionsRules <a name="CodepipelinePipelineStagesOnFailureConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailureConditionsRules {
	Commands: *[]*string,
	Configuration: *string,
	InputArtifacts: interface{},
	Name: *string,
	Region: *string,
	RoleArn: *string,
	RuleTypeId: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands">Commands</a></code> | <code>*[]*string</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration">Configuration</a></code> | <code>*string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name">Name</a></code> | <code>*string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region">Region</a></code> | <code>*string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn">RoleArn</a></code> | <code>*string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands"></a>

```go
Commands *[]*string
```

- *Type:* *[]*string

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration"></a>

```go
Configuration *string
```

- *Type:* *string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts"></a>

```go
InputArtifacts interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name"></a>

```go
Name *string
```

- *Type:* *string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region"></a>

```go
Region *string
```

- *Type:* *string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId"></a>

```go
RuleTypeId CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts {
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>*string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId {
	Category: *string,
	Owner: *string,
	Provider: *string,
	Version: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>*string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>*string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>*string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>*string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category"></a>

```go
Category *string
```

- *Type:* *string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner"></a>

```go
Owner *string
```

- *Type:* *string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version"></a>

```go
Version *string
```

- *Type:* *string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesOnFailureRetryConfiguration <a name="CodepipelinePipelineStagesOnFailureRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration {
	RetryMode: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode">RetryMode</a></code> | <code>*string</code> | The specified retry mode type for the given stage. |

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode"></a>

```go
RetryMode *string
```

- *Type:* *string

The specified retry mode type for the given stage.

FAILED_ACTIONS will retry only the failed actions. ALL_ACTIONS will retry both failed and successful

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_mode | CodepipelinePipeline#retry_mode}

---

### CodepipelinePipelineStagesOnSuccess <a name="CodepipelinePipelineStagesOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnSuccess {
	Conditions: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions">Conditions</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions"></a>

```go
Conditions interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesOnSuccessConditions <a name="CodepipelinePipelineStagesOnSuccessConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnSuccessConditions {
	Result: *string,
	Rules: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result">Result</a></code> | <code>*string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules">Rules</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result"></a>

```go
Result *string
```

- *Type:* *string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules"></a>

```go
Rules interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnSuccessConditionsRules <a name="CodepipelinePipelineStagesOnSuccessConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnSuccessConditionsRules {
	Commands: *[]*string,
	Configuration: *string,
	InputArtifacts: interface{},
	Name: *string,
	Region: *string,
	RoleArn: *string,
	RuleTypeId: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands">Commands</a></code> | <code>*[]*string</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration">Configuration</a></code> | <code>*string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name">Name</a></code> | <code>*string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region">Region</a></code> | <code>*string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn">RoleArn</a></code> | <code>*string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands"></a>

```go
Commands *[]*string
```

- *Type:* *[]*string

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration"></a>

```go
Configuration *string
```

- *Type:* *string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts"></a>

```go
InputArtifacts interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name"></a>

```go
Name *string
```

- *Type:* *string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region"></a>

```go
Region *string
```

- *Type:* *string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId"></a>

```go
RuleTypeId CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts {
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>*string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId {
	Category: *string,
	Owner: *string,
	Provider: *string,
	Version: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>*string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>*string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>*string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>*string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category"></a>

```go
Category *string
```

- *Type:* *string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner"></a>

```go
Owner *string
```

- *Type:* *string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version"></a>

```go
Version *string
```

- *Type:* *string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineTags <a name="CodepipelinePipelineTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key">Key</a></code> | <code>*string</code> | The tag's key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value">Value</a></code> | <code>*string</code> | The tag's value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The tag's key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#key | CodepipelinePipeline#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The tag's value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineTriggers <a name="CodepipelinePipelineTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggers {
	GitConfiguration: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration,
	ProviderType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration">GitConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | A type of trigger configuration for Git-based source actions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType">ProviderType</a></code> | <code>*string</code> | The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration. |

---

##### `GitConfiguration`<sup>Optional</sup> <a name="GitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration"></a>

```go
GitConfiguration CodepipelinePipelineTriggersGitConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

A type of trigger configuration for Git-based source actions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#git_configuration | CodepipelinePipeline#git_configuration}

---

##### `ProviderType`<sup>Optional</sup> <a name="ProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType"></a>

```go
ProviderType *string
```

- *Type:* *string

The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider_type | CodepipelinePipeline#provider_type}

---

### CodepipelinePipelineTriggersGitConfiguration <a name="CodepipelinePipelineTriggersGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfiguration {
	PullRequest: interface{},
	Push: interface{},
	SourceActionName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest">PullRequest</a></code> | <code>interface{}</code> | The field where the repository event that will start the pipeline is specified as pull requests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push">Push</a></code> | <code>interface{}</code> | The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName">SourceActionName</a></code> | <code>*string</code> | The name of the pipeline source action where the trigger configuration, such as Git tags, is specified. |

---

##### `PullRequest`<sup>Optional</sup> <a name="PullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest"></a>

```go
PullRequest interface{}
```

- *Type:* interface{}

The field where the repository event that will start the pipeline is specified as pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pull_request | CodepipelinePipeline#pull_request}

---

##### `Push`<sup>Optional</sup> <a name="Push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push"></a>

```go
Push interface{}
```

- *Type:* interface{}

The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#push | CodepipelinePipeline#push}

---

##### `SourceActionName`<sup>Optional</sup> <a name="SourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName"></a>

```go
SourceActionName *string
```

- *Type:* *string

The name of the pipeline source action where the trigger configuration, such as Git tags, is specified.

The trigger configuration will start the pipeline upon the specified change only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#source_action_name | CodepipelinePipeline#source_action_name}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequest <a name="CodepipelinePipelineTriggersGitConfigurationPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest {
	Branches: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches,
	Events: *[]*string,
	FilePaths: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events">Events</a></code> | <code>*[]*string</code> | The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |

---

##### `Branches`<sup>Optional</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches"></a>

```go
Branches CodepipelinePipelineTriggersGitConfigurationPullRequestBranches
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `Events`<sup>Optional</sup> <a name="Events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events"></a>

```go
Events *[]*string
```

- *Type:* *[]*string

The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#events | CodepipelinePipeline#events}

---

##### `FilePaths`<sup>Optional</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths"></a>

```go
FilePaths CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestBranches <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches {
	Excludes: *[]*string,
	Includes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes">Excludes</a></code> | <code>*[]*string</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes">Includes</a></code> | <code>*[]*string</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes"></a>

```go
Excludes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes"></a>

```go
Includes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths {
	Excludes: *[]*string,
	Includes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes">Excludes</a></code> | <code>*[]*string</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes">Includes</a></code> | <code>*[]*string</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes"></a>

```go
Excludes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes"></a>

```go
Includes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPush <a name="CodepipelinePipelineTriggersGitConfigurationPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPush {
	Branches: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches,
	FilePaths: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths,
	Tags: github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline. |

---

##### `Branches`<sup>Optional</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches"></a>

```go
Branches CodepipelinePipelineTriggersGitConfigurationPushBranches
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `FilePaths`<sup>Optional</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths"></a>

```go
FilePaths CodepipelinePipelineTriggersGitConfigurationPushFilePaths
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags"></a>

```go
Tags CodepipelinePipelineTriggersGitConfigurationPushTags
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

### CodepipelinePipelineTriggersGitConfigurationPushBranches <a name="CodepipelinePipelineTriggersGitConfigurationPushBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches {
	Excludes: *[]*string,
	Includes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes">Excludes</a></code> | <code>*[]*string</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes">Includes</a></code> | <code>*[]*string</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes"></a>

```go
Excludes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes"></a>

```go
Includes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPushFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths {
	Excludes: *[]*string,
	Includes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes">Excludes</a></code> | <code>*[]*string</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes">Includes</a></code> | <code>*[]*string</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes"></a>

```go
Excludes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes"></a>

```go
Includes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushTags <a name="CodepipelinePipelineTriggersGitConfigurationPushTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineTriggersGitConfigurationPushTags {
	Excludes: *[]*string,
	Includes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes">Excludes</a></code> | <code>*[]*string</code> | The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes">Includes</a></code> | <code>*[]*string</code> | The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes"></a>

```go
Excludes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes"></a>

```go
Includes *[]*string
```

- *Type:* *[]*string

The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineVariables <a name="CodepipelinePipelineVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

&codepipelinepipeline.CodepipelinePipelineVariables {
	DefaultValue: *string,
	Description: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue">DefaultValue</a></code> | <code>*string</code> | The value of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description">Description</a></code> | <code>*string</code> | The description of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name">Name</a></code> | <code>*string</code> | The name of a pipeline-level variable. |

---

##### `DefaultValue`<sup>Optional</sup> <a name="DefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue"></a>

```go
DefaultValue *string
```

- *Type:* *string

The value of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#default_value | CodepipelinePipeline#default_value}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description"></a>

```go
Description *string
```

- *Type:* *string

The description of a pipeline-level variable.

It's used to add additional context about the variable, and not being used at time when pipeline executes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#description | CodepipelinePipeline#description}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference <a name="CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineArtifactStoreEncryptionKeyOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetType">ResetType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetId` <a name="ResetId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetId"></a>

```go
func ResetId()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetType"></a>

```go
func ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineArtifactStoreOutputReference <a name="CodepipelinePipelineArtifactStoreOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineArtifactStoreOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineArtifactStoreOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey">PutEncryptionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetEncryptionKey">ResetEncryptionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetLocation">ResetLocation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetType">ResetType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEncryptionKey` <a name="PutEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey"></a>

```go
func PutEncryptionKey(value CodepipelinePipelineArtifactStoreEncryptionKey)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---

##### `ResetEncryptionKey` <a name="ResetEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetEncryptionKey"></a>

```go
func ResetEncryptionKey()
```

##### `ResetLocation` <a name="ResetLocation" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetLocation"></a>

```go
func ResetLocation()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetType"></a>

```go
func ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput">EncryptionKeyInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput">LocationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location">Location</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EncryptionKey`<sup>Required</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey"></a>

```go
func EncryptionKey() CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a>

---

##### `EncryptionKeyInput`<sup>Optional</sup> <a name="EncryptionKeyInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput"></a>

```go
func EncryptionKeyInput() interface{}
```

- *Type:* interface{}

---

##### `LocationInput`<sup>Optional</sup> <a name="LocationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput"></a>

```go
func LocationInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `Location`<sup>Required</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location"></a>

```go
func Location() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineArtifactStoresList <a name="CodepipelinePipelineArtifactStoresList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineArtifactStoresList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineArtifactStoresList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineArtifactStoresOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineArtifactStoresOutputReference <a name="CodepipelinePipelineArtifactStoresOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineArtifactStoresOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineArtifactStoresOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore">PutArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetArtifactStore">ResetArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetRegion">ResetRegion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutArtifactStore` <a name="PutArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore"></a>

```go
func PutArtifactStore(value CodepipelinePipelineArtifactStoresArtifactStore)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

---

##### `ResetArtifactStore` <a name="ResetArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetArtifactStore"></a>

```go
func ResetArtifactStore()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetRegion"></a>

```go
func ResetRegion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput">ArtifactStoreInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region">Region</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ArtifactStore`<sup>Required</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore"></a>

```go
func ArtifactStore() CodepipelinePipelineArtifactStoreOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `ArtifactStoreInput`<sup>Optional</sup> <a name="ArtifactStoreInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput"></a>

```go
func ArtifactStoreInput() interface{}
```

- *Type:* interface{}

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineDisableInboundStageTransitionsList <a name="CodepipelinePipelineDisableInboundStageTransitionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineDisableInboundStageTransitionsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineDisableInboundStageTransitionsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineDisableInboundStageTransitionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineDisableInboundStageTransitionsOutputReference <a name="CodepipelinePipelineDisableInboundStageTransitionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineDisableInboundStageTransitionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineDisableInboundStageTransitionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetReason">ResetReason</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetStageName">ResetStageName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetReason` <a name="ResetReason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetReason"></a>

```go
func ResetReason()
```

##### `ResetStageName` <a name="ResetStageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetStageName"></a>

```go
func ResetStageName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput">ReasonInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput">StageNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason">Reason</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName">StageName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ReasonInput`<sup>Optional</sup> <a name="ReasonInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput"></a>

```go
func ReasonInput() *string
```

- *Type:* *string

---

##### `StageNameInput`<sup>Optional</sup> <a name="StageNameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput"></a>

```go
func StageNameInput() *string
```

- *Type:* *string

---

##### `Reason`<sup>Required</sup> <a name="Reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason"></a>

```go
func Reason() *string
```

- *Type:* *string

---

##### `StageName`<sup>Required</sup> <a name="StageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName"></a>

```go
func StageName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsActionTypeIdOutputReference <a name="CodepipelinePipelineStagesActionsActionTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsActionTypeIdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineStagesActionsActionTypeIdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput">CategoryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput">OwnerInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput">ProviderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput">VersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category">Category</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner">Owner</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider">Provider</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version">Version</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CategoryInput`<sup>Optional</sup> <a name="CategoryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput"></a>

```go
func CategoryInput() *string
```

- *Type:* *string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput"></a>

```go
func OwnerInput() *string
```

- *Type:* *string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput"></a>

```go
func ProviderInput() *string
```

- *Type:* *string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput"></a>

```go
func VersionInput() *string
```

- *Type:* *string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category"></a>

```go
func Category() *string
```

- *Type:* *string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner"></a>

```go
func Owner() *string
```

- *Type:* *string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider"></a>

```go
func Provider() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version"></a>

```go
func Version() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesList <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsEnvironmentVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesActionsEnvironmentVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetType"></a>

```go
func ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsInputArtifactsList <a name="CodepipelinePipelineStagesActionsInputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsInputArtifactsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesActionsInputArtifactsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesActionsInputArtifactsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsInputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsInputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsInputArtifactsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesActionsInputArtifactsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsList <a name="CodepipelinePipelineStagesActionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesActionsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesActionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsOutputArtifactsList <a name="CodepipelinePipelineStagesActionsOutputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsOutputArtifactsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesActionsOutputArtifactsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesActionsOutputArtifactsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsOutputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsOutputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsOutputArtifactsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesActionsOutputArtifactsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetFiles">ResetFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetFiles` <a name="ResetFiles" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetFiles"></a>

```go
func ResetFiles()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput">FilesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files">Files</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FilesInput`<sup>Optional</sup> <a name="FilesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput"></a>

```go
func FilesInput() *[]*string
```

- *Type:* *[]*string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Files`<sup>Required</sup> <a name="Files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files"></a>

```go
func Files() *[]*string
```

- *Type:* *[]*string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesActionsOutputReference <a name="CodepipelinePipelineStagesActionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesActionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesActionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId">PutActionTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables">PutEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts">PutInputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts">PutOutputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetCommands">ResetCommands</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetConfiguration">ResetConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetEnvironmentVariables">ResetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetInputArtifacts">ResetInputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetNamespace">ResetNamespace</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputArtifacts">ResetOutputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputVariables">ResetOutputVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRoleArn">ResetRoleArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRunOrder">ResetRunOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetTimeoutInMinutes">ResetTimeoutInMinutes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutActionTypeId` <a name="PutActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId"></a>

```go
func PutActionTypeId(value CodepipelinePipelineStagesActionsActionTypeId)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables"></a>

```go
func PutEnvironmentVariables(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* interface{}

---

##### `PutInputArtifacts` <a name="PutInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts"></a>

```go
func PutInputArtifacts(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* interface{}

---

##### `PutOutputArtifacts` <a name="PutOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts"></a>

```go
func PutOutputArtifacts(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetCommands` <a name="ResetCommands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetCommands"></a>

```go
func ResetCommands()
```

##### `ResetConfiguration` <a name="ResetConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetConfiguration"></a>

```go
func ResetConfiguration()
```

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetEnvironmentVariables"></a>

```go
func ResetEnvironmentVariables()
```

##### `ResetInputArtifacts` <a name="ResetInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetInputArtifacts"></a>

```go
func ResetInputArtifacts()
```

##### `ResetNamespace` <a name="ResetNamespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetNamespace"></a>

```go
func ResetNamespace()
```

##### `ResetOutputArtifacts` <a name="ResetOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputArtifacts"></a>

```go
func ResetOutputArtifacts()
```

##### `ResetOutputVariables` <a name="ResetOutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputVariables"></a>

```go
func ResetOutputVariables()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRegion"></a>

```go
func ResetRegion()
```

##### `ResetRoleArn` <a name="ResetRoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRoleArn"></a>

```go
func ResetRoleArn()
```

##### `ResetRunOrder` <a name="ResetRunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRunOrder"></a>

```go
func ResetRunOrder()
```

##### `ResetTimeoutInMinutes` <a name="ResetTimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetTimeoutInMinutes"></a>

```go
func ResetTimeoutInMinutes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId">ActionTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts">InputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts">OutputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput">ActionTypeIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput">CommandsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput">ConfigurationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput">InputArtifactsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput">NamespaceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput">OutputArtifactsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput">OutputVariablesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput">RunOrderInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput">TimeoutInMinutesInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands">Commands</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration">Configuration</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace">Namespace</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables">OutputVariables</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region">Region</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn">RoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder">RunOrder</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes">TimeoutInMinutes</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ActionTypeId`<sup>Required</sup> <a name="ActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId"></a>

```go
func ActionTypeId() CodepipelinePipelineStagesActionsActionTypeIdOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a>

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables"></a>

```go
func EnvironmentVariables() CodepipelinePipelineStagesActionsEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a>

---

##### `InputArtifacts`<sup>Required</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts"></a>

```go
func InputArtifacts() CodepipelinePipelineStagesActionsInputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `OutputArtifacts`<sup>Required</sup> <a name="OutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts"></a>

```go
func OutputArtifacts() CodepipelinePipelineStagesActionsOutputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a>

---

##### `ActionTypeIdInput`<sup>Optional</sup> <a name="ActionTypeIdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput"></a>

```go
func ActionTypeIdInput() interface{}
```

- *Type:* interface{}

---

##### `CommandsInput`<sup>Optional</sup> <a name="CommandsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput"></a>

```go
func CommandsInput() *[]*string
```

- *Type:* *[]*string

---

##### `ConfigurationInput`<sup>Optional</sup> <a name="ConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput"></a>

```go
func ConfigurationInput() *string
```

- *Type:* *string

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput"></a>

```go
func EnvironmentVariablesInput() interface{}
```

- *Type:* interface{}

---

##### `InputArtifactsInput`<sup>Optional</sup> <a name="InputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput"></a>

```go
func InputArtifactsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `NamespaceInput`<sup>Optional</sup> <a name="NamespaceInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput"></a>

```go
func NamespaceInput() *string
```

- *Type:* *string

---

##### `OutputArtifactsInput`<sup>Optional</sup> <a name="OutputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput"></a>

```go
func OutputArtifactsInput() interface{}
```

- *Type:* interface{}

---

##### `OutputVariablesInput`<sup>Optional</sup> <a name="OutputVariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput"></a>

```go
func OutputVariablesInput() *[]*string
```

- *Type:* *[]*string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput"></a>

```go
func RoleArnInput() *string
```

- *Type:* *string

---

##### `RunOrderInput`<sup>Optional</sup> <a name="RunOrderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput"></a>

```go
func RunOrderInput() *f64
```

- *Type:* *f64

---

##### `TimeoutInMinutesInput`<sup>Optional</sup> <a name="TimeoutInMinutesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput"></a>

```go
func TimeoutInMinutesInput() *f64
```

- *Type:* *f64

---

##### `Commands`<sup>Required</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands"></a>

```go
func Commands() *[]*string
```

- *Type:* *[]*string

---

##### `Configuration`<sup>Required</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration"></a>

```go
func Configuration() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Namespace`<sup>Required</sup> <a name="Namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace"></a>

```go
func Namespace() *string
```

- *Type:* *string

---

##### `OutputVariables`<sup>Required</sup> <a name="OutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables"></a>

```go
func OutputVariables() *[]*string
```

- *Type:* *[]*string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn"></a>

```go
func RoleArn() *string
```

- *Type:* *string

---

##### `RunOrder`<sup>Required</sup> <a name="RunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder"></a>

```go
func RunOrder() *f64
```

- *Type:* *f64

---

##### `TimeoutInMinutes`<sup>Required</sup> <a name="TimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes"></a>

```go
func TimeoutInMinutes() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesBlockersList <a name="CodepipelinePipelineStagesBlockersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesBlockersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesBlockersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesBlockersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesBlockersOutputReference <a name="CodepipelinePipelineStagesBlockersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesBlockersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesBlockersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetType">ResetType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetType"></a>

```go
func ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesList <a name="CodepipelinePipelineStagesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureConditionsList <a name="CodepipelinePipelineStagesOnFailureConditionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureConditionsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesOnFailureConditionsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesOnFailureConditionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureConditionsOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureConditionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesOnFailureConditionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules">PutRules</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetResult">ResetResult</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetRules">ResetRules</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutRules` <a name="PutRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules"></a>

```go
func PutRules(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetResult` <a name="ResetResult" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetResult"></a>

```go
func ResetResult()
```

##### `ResetRules` <a name="ResetRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetRules"></a>

```go
func ResetRules()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules">Rules</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput">ResultInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput">RulesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result">Result</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Rules`<sup>Required</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules"></a>

```go
func Rules() CodepipelinePipelineStagesOnFailureConditionsRulesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a>

---

##### `ResultInput`<sup>Optional</sup> <a name="ResultInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput"></a>

```go
func ResultInput() *string
```

- *Type:* *string

---

##### `RulesInput`<sup>Optional</sup> <a name="RulesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput"></a>

```go
func RulesInput() interface{}
```

- *Type:* interface{}

---

##### `Result`<sup>Required</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result"></a>

```go
func Result() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureConditionsRulesList <a name="CodepipelinePipelineStagesOnFailureConditionsRulesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureConditionsRulesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineStagesOnFailureConditionsRulesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureConditionsRulesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts">PutInputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId">PutRuleTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetCommands">ResetCommands</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetConfiguration">ResetConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetInputArtifacts">ResetInputArtifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRoleArn">ResetRoleArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRuleTypeId">ResetRuleTypeId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutInputArtifacts` <a name="PutInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts"></a>

```go
func PutInputArtifacts(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRuleTypeId` <a name="PutRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId"></a>

```go
func PutRuleTypeId(value CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---

##### `ResetCommands` <a name="ResetCommands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetCommands"></a>

```go
func ResetCommands()
```

##### `ResetConfiguration` <a name="ResetConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetConfiguration"></a>

```go
func ResetConfiguration()
```

##### `ResetInputArtifacts` <a name="ResetInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetInputArtifacts"></a>

```go
func ResetInputArtifacts()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRegion"></a>

```go
func ResetRegion()
```

##### `ResetRoleArn` <a name="ResetRoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRoleArn"></a>

```go
func ResetRoleArn()
```

##### `ResetRuleTypeId` <a name="ResetRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRuleTypeId"></a>

```go
func ResetRuleTypeId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts">InputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput">CommandsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput">ConfigurationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput">InputArtifactsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput">RuleTypeIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands">Commands</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration">Configuration</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region">Region</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn">RoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InputArtifacts`<sup>Required</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts"></a>

```go
func InputArtifacts() CodepipelinePipelineStagesActionsInputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `RuleTypeId`<sup>Required</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId"></a>

```go
func RuleTypeId() CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a>

---

##### `CommandsInput`<sup>Optional</sup> <a name="CommandsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput"></a>

```go
func CommandsInput() *[]*string
```

- *Type:* *[]*string

---

##### `ConfigurationInput`<sup>Optional</sup> <a name="ConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput"></a>

```go
func ConfigurationInput() *string
```

- *Type:* *string

---

##### `InputArtifactsInput`<sup>Optional</sup> <a name="InputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput"></a>

```go
func InputArtifactsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput"></a>

```go
func RoleArnInput() *string
```

- *Type:* *string

---

##### `RuleTypeIdInput`<sup>Optional</sup> <a name="RuleTypeIdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput"></a>

```go
func RuleTypeIdInput() interface{}
```

- *Type:* interface{}

---

##### `Commands`<sup>Required</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands"></a>

```go
func Commands() *[]*string
```

- *Type:* *[]*string

---

##### `Configuration`<sup>Required</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration"></a>

```go
func Configuration() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn"></a>

```go
func RoleArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetCategory">ResetCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetOwner">ResetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetProvider">ResetProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetVersion">ResetVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCategory` <a name="ResetCategory" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetCategory"></a>

```go
func ResetCategory()
```

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetOwner"></a>

```go
func ResetOwner()
```

##### `ResetProvider` <a name="ResetProvider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetProvider"></a>

```go
func ResetProvider()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetVersion"></a>

```go
func ResetVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput">CategoryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput">OwnerInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput">ProviderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput">VersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category">Category</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner">Owner</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider">Provider</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version">Version</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CategoryInput`<sup>Optional</sup> <a name="CategoryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput"></a>

```go
func CategoryInput() *string
```

- *Type:* *string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput"></a>

```go
func OwnerInput() *string
```

- *Type:* *string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput"></a>

```go
func ProviderInput() *string
```

- *Type:* *string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput"></a>

```go
func VersionInput() *string
```

- *Type:* *string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category"></a>

```go
func Category() *string
```

- *Type:* *string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner"></a>

```go
func Owner() *string
```

- *Type:* *string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider"></a>

```go
func Provider() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version"></a>

```go
func Version() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureOutputReference <a name="CodepipelinePipelineStagesOnFailureOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineStagesOnFailureOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions">PutConditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration">PutRetryConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetConditions">ResetConditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetResult">ResetResult</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetRetryConfiguration">ResetRetryConfiguration</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConditions` <a name="PutConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions"></a>

```go
func PutConditions(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRetryConfiguration` <a name="PutRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration"></a>

```go
func PutRetryConfiguration(value CodepipelinePipelineStagesOnFailureRetryConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---

##### `ResetConditions` <a name="ResetConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetConditions"></a>

```go
func ResetConditions()
```

##### `ResetResult` <a name="ResetResult" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetResult"></a>

```go
func ResetResult()
```

##### `ResetRetryConfiguration` <a name="ResetRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetRetryConfiguration"></a>

```go
func ResetRetryConfiguration()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions">Conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration">RetryConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput">ConditionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput">ResultInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput">RetryConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result">Result</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Conditions`<sup>Required</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions"></a>

```go
func Conditions() CodepipelinePipelineStagesOnFailureConditionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `RetryConfiguration`<sup>Required</sup> <a name="RetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration"></a>

```go
func RetryConfiguration() CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a>

---

##### `ConditionsInput`<sup>Optional</sup> <a name="ConditionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput"></a>

```go
func ConditionsInput() interface{}
```

- *Type:* interface{}

---

##### `ResultInput`<sup>Optional</sup> <a name="ResultInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput"></a>

```go
func ResultInput() *string
```

- *Type:* *string

---

##### `RetryConfigurationInput`<sup>Optional</sup> <a name="RetryConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput"></a>

```go
func RetryConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `Result`<sup>Required</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result"></a>

```go
func Result() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference <a name="CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resetRetryMode">ResetRetryMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRetryMode` <a name="ResetRetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resetRetryMode"></a>

```go
func ResetRetryMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput">RetryModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode">RetryMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RetryModeInput`<sup>Optional</sup> <a name="RetryModeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput"></a>

```go
func RetryModeInput() *string
```

- *Type:* *string

---

##### `RetryMode`<sup>Required</sup> <a name="RetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode"></a>

```go
func RetryMode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOnSuccessOutputReference <a name="CodepipelinePipelineStagesOnSuccessOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOnSuccessOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineStagesOnSuccessOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions">PutConditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resetConditions">ResetConditions</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConditions` <a name="PutConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions"></a>

```go
func PutConditions(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetConditions` <a name="ResetConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resetConditions"></a>

```go
func ResetConditions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions">Conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput">ConditionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Conditions`<sup>Required</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions"></a>

```go
func Conditions() CodepipelinePipelineStagesOnFailureConditionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `ConditionsInput`<sup>Optional</sup> <a name="ConditionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput"></a>

```go
func ConditionsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineStagesOutputReference <a name="CodepipelinePipelineStagesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineStagesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineStagesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions">PutActions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry">PutBeforeEntry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers">PutBlockers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure">PutOnFailure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess">PutOnSuccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBeforeEntry">ResetBeforeEntry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBlockers">ResetBlockers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnFailure">ResetOnFailure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnSuccess">ResetOnSuccess</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutActions` <a name="PutActions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions"></a>

```go
func PutActions(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions.parameter.value"></a>

- *Type:* interface{}

---

##### `PutBeforeEntry` <a name="PutBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry"></a>

```go
func PutBeforeEntry(value CodepipelinePipelineStagesBeforeEntry)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

---

##### `PutBlockers` <a name="PutBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers"></a>

```go
func PutBlockers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers.parameter.value"></a>

- *Type:* interface{}

---

##### `PutOnFailure` <a name="PutOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure"></a>

```go
func PutOnFailure(value CodepipelinePipelineStagesOnFailure)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---

##### `PutOnSuccess` <a name="PutOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess"></a>

```go
func PutOnSuccess(value CodepipelinePipelineStagesOnSuccess)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---

##### `ResetBeforeEntry` <a name="ResetBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBeforeEntry"></a>

```go
func ResetBeforeEntry()
```

##### `ResetBlockers` <a name="ResetBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBlockers"></a>

```go
func ResetBlockers()
```

##### `ResetOnFailure` <a name="ResetOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnFailure"></a>

```go
func ResetOnFailure()
```

##### `ResetOnSuccess` <a name="ResetOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnSuccess"></a>

```go
func ResetOnSuccess()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions">Actions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry">BeforeEntry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers">Blockers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure">OnFailure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess">OnSuccess</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput">ActionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput">BeforeEntryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput">BlockersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput">OnFailureInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput">OnSuccessInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Actions`<sup>Required</sup> <a name="Actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions"></a>

```go
func Actions() CodepipelinePipelineStagesActionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a>

---

##### `BeforeEntry`<sup>Required</sup> <a name="BeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry"></a>

```go
func BeforeEntry() CodepipelinePipelineStagesOnSuccessOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `Blockers`<sup>Required</sup> <a name="Blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers"></a>

```go
func Blockers() CodepipelinePipelineStagesBlockersList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a>

---

##### `OnFailure`<sup>Required</sup> <a name="OnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure"></a>

```go
func OnFailure() CodepipelinePipelineStagesOnFailureOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a>

---

##### `OnSuccess`<sup>Required</sup> <a name="OnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess"></a>

```go
func OnSuccess() CodepipelinePipelineStagesOnSuccessOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `ActionsInput`<sup>Optional</sup> <a name="ActionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput"></a>

```go
func ActionsInput() interface{}
```

- *Type:* interface{}

---

##### `BeforeEntryInput`<sup>Optional</sup> <a name="BeforeEntryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput"></a>

```go
func BeforeEntryInput() interface{}
```

- *Type:* interface{}

---

##### `BlockersInput`<sup>Optional</sup> <a name="BlockersInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput"></a>

```go
func BlockersInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `OnFailureInput`<sup>Optional</sup> <a name="OnFailureInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput"></a>

```go
func OnFailureInput() interface{}
```

- *Type:* interface{}

---

##### `OnSuccessInput`<sup>Optional</sup> <a name="OnSuccessInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput"></a>

```go
func OnSuccessInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTagsList <a name="CodepipelinePipelineTagsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTagsOutputReference <a name="CodepipelinePipelineTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineTriggersGitConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest">PutPullRequest</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush">PutPush</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPullRequest">ResetPullRequest</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPush">ResetPush</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetSourceActionName">ResetSourceActionName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPullRequest` <a name="PutPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest"></a>

```go
func PutPullRequest(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest.parameter.value"></a>

- *Type:* interface{}

---

##### `PutPush` <a name="PutPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush"></a>

```go
func PutPush(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetPullRequest` <a name="ResetPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPullRequest"></a>

```go
func ResetPullRequest()
```

##### `ResetPush` <a name="ResetPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPush"></a>

```go
func ResetPush()
```

##### `ResetSourceActionName` <a name="ResetSourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetSourceActionName"></a>

```go
func ResetSourceActionName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest">PullRequest</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push">Push</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput">PullRequestInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput">PushInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput">SourceActionNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName">SourceActionName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PullRequest`<sup>Required</sup> <a name="PullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest"></a>

```go
func PullRequest() CodepipelinePipelineTriggersGitConfigurationPullRequestList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a>

---

##### `Push`<sup>Required</sup> <a name="Push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push"></a>

```go
func Push() CodepipelinePipelineTriggersGitConfigurationPushList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a>

---

##### `PullRequestInput`<sup>Optional</sup> <a name="PullRequestInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput"></a>

```go
func PullRequestInput() interface{}
```

- *Type:* interface{}

---

##### `PushInput`<sup>Optional</sup> <a name="PushInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput"></a>

```go
func PushInput() interface{}
```

- *Type:* interface{}

---

##### `SourceActionNameInput`<sup>Optional</sup> <a name="SourceActionNameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput"></a>

```go
func SourceActionNameInput() *string
```

- *Type:* *string

---

##### `SourceActionName`<sup>Required</sup> <a name="SourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName"></a>

```go
func SourceActionName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestList <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationPullRequestList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineTriggersGitConfigurationPullRequestList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches">PutBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths">PutFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetBranches">ResetBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetEvents">ResetEvents</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetFilePaths">ResetFilePaths</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBranches` <a name="PutBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches"></a>

```go
func PutBranches(value CodepipelinePipelineTriggersGitConfigurationPullRequestBranches)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

---

##### `PutFilePaths` <a name="PutFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths"></a>

```go
func PutFilePaths(value CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

---

##### `ResetBranches` <a name="ResetBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetBranches"></a>

```go
func ResetBranches()
```

##### `ResetEvents` <a name="ResetEvents" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetEvents"></a>

```go
func ResetEvents()
```

##### `ResetFilePaths` <a name="ResetFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetFilePaths"></a>

```go
func ResetFilePaths()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput">BranchesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput">EventsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput">FilePathsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events">Events</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Branches`<sup>Required</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches"></a>

```go
func Branches() CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `FilePaths`<sup>Required</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths"></a>

```go
func FilePaths() CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `BranchesInput`<sup>Optional</sup> <a name="BranchesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput"></a>

```go
func BranchesInput() interface{}
```

- *Type:* interface{}

---

##### `EventsInput`<sup>Optional</sup> <a name="EventsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput"></a>

```go
func EventsInput() *[]*string
```

- *Type:* *[]*string

---

##### `FilePathsInput`<sup>Optional</sup> <a name="FilePathsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput"></a>

```go
func FilePathsInput() interface{}
```

- *Type:* interface{}

---

##### `Events`<sup>Required</sup> <a name="Events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events"></a>

```go
func Events() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationPushList <a name="CodepipelinePipelineTriggersGitConfigurationPushList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationPushList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineTriggersGitConfigurationPushList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineTriggersGitConfigurationPushOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationPushOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationPushOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineTriggersGitConfigurationPushOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches">PutBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths">PutFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetBranches">ResetBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetFilePaths">ResetFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBranches` <a name="PutBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches"></a>

```go
func PutBranches(value CodepipelinePipelineTriggersGitConfigurationPushBranches)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

---

##### `PutFilePaths` <a name="PutFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths"></a>

```go
func PutFilePaths(value CodepipelinePipelineTriggersGitConfigurationPushFilePaths)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags"></a>

```go
func PutTags(value CodepipelinePipelineTriggersGitConfigurationPushTags)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---

##### `ResetBranches` <a name="ResetBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetBranches"></a>

```go
func ResetBranches()
```

##### `ResetFilePaths` <a name="ResetFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetFilePaths"></a>

```go
func ResetFilePaths()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetTags"></a>

```go
func ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput">BranchesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput">FilePathsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Branches`<sup>Required</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches"></a>

```go
func Branches() CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `FilePaths`<sup>Required</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths"></a>

```go
func FilePaths() CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags"></a>

```go
func Tags() CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `BranchesInput`<sup>Optional</sup> <a name="BranchesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput"></a>

```go
func BranchesInput() interface{}
```

- *Type:* interface{}

---

##### `FilePathsInput`<sup>Optional</sup> <a name="FilePathsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput"></a>

```go
func FilePathsInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetExcludes">ResetExcludes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetIncludes">ResetIncludes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetExcludes` <a name="ResetExcludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetExcludes"></a>

```go
func ResetExcludes()
```

##### `ResetIncludes` <a name="ResetIncludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetIncludes"></a>

```go
func ResetIncludes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput">ExcludesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput">IncludesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes">Excludes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes">Includes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExcludesInput`<sup>Optional</sup> <a name="ExcludesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput"></a>

```go
func ExcludesInput() *[]*string
```

- *Type:* *[]*string

---

##### `IncludesInput`<sup>Optional</sup> <a name="IncludesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput"></a>

```go
func IncludesInput() *[]*string
```

- *Type:* *[]*string

---

##### `Excludes`<sup>Required</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes"></a>

```go
func Excludes() *[]*string
```

- *Type:* *[]*string

---

##### `Includes`<sup>Required</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes"></a>

```go
func Includes() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersList <a name="CodepipelinePipelineTriggersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineTriggersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineTriggersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineTriggersOutputReference <a name="CodepipelinePipelineTriggersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineTriggersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineTriggersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration">PutGitConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetGitConfiguration">ResetGitConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetProviderType">ResetProviderType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitConfiguration` <a name="PutGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration"></a>

```go
func PutGitConfiguration(value CodepipelinePipelineTriggersGitConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---

##### `ResetGitConfiguration` <a name="ResetGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetGitConfiguration"></a>

```go
func ResetGitConfiguration()
```

##### `ResetProviderType` <a name="ResetProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetProviderType"></a>

```go
func ResetProviderType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration">GitConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput">GitConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput">ProviderTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType">ProviderType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitConfiguration`<sup>Required</sup> <a name="GitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration"></a>

```go
func GitConfiguration() CodepipelinePipelineTriggersGitConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a>

---

##### `GitConfigurationInput`<sup>Optional</sup> <a name="GitConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput"></a>

```go
func GitConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `ProviderTypeInput`<sup>Optional</sup> <a name="ProviderTypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput"></a>

```go
func ProviderTypeInput() *string
```

- *Type:* *string

---

##### `ProviderType`<sup>Required</sup> <a name="ProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType"></a>

```go
func ProviderType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineVariablesList <a name="CodepipelinePipelineVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CodepipelinePipelineVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get"></a>

```go
func Get(index *f64) CodepipelinePipelineVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CodepipelinePipelineVariablesOutputReference <a name="CodepipelinePipelineVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/codepipeline/v3/codepipelinepipeline"

codepipelinepipeline.NewCodepipelinePipelineVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CodepipelinePipelineVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDefaultValue">ResetDefaultValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDefaultValue` <a name="ResetDefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDefaultValue"></a>

```go
func ResetDefaultValue()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput">DefaultValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue">DefaultValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DefaultValueInput`<sup>Optional</sup> <a name="DefaultValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput"></a>

```go
func DefaultValueInput() *string
```

- *Type:* *string

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `DefaultValue`<sup>Required</sup> <a name="DefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue"></a>

```go
func DefaultValue() *string
```

- *Type:* *string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



