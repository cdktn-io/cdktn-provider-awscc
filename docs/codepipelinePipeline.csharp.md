# `codepipelinePipeline` Submodule <a name="`codepipelinePipeline` Submodule" id="@cdktn/provider-awscc.codepipelinePipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CodepipelinePipeline <a name="CodepipelinePipeline" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline | awscc_codepipeline_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipeline(Construct Scope, string Id, CodepipelinePipelineConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig">CodepipelinePipelineConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.config"></a>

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

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutArtifactStore` <a name="PutArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore"></a>

```csharp
private void PutArtifactStore(CodepipelinePipelineArtifactStore Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---

##### `PutArtifactStores` <a name="PutArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores"></a>

```csharp
private void PutArtifactStores(IResolvable|CodepipelinePipelineArtifactStores[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]

---

##### `PutDisableInboundStageTransitions` <a name="PutDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions"></a>

```csharp
private void PutDisableInboundStageTransitions(IResolvable|CodepipelinePipelineDisableInboundStageTransitions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]

---

##### `PutStages` <a name="PutStages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages"></a>

```csharp
private void PutStages(IResolvable|CodepipelinePipelineStages[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags"></a>

```csharp
private void PutTags(IResolvable|CodepipelinePipelineTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]

---

##### `PutTriggers` <a name="PutTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers"></a>

```csharp
private void PutTriggers(IResolvable|CodepipelinePipelineTriggers[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]

---

##### `PutVariables` <a name="PutVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables"></a>

```csharp
private void PutVariables(IResolvable|CodepipelinePipelineVariables[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]

---

##### `ResetArtifactStore` <a name="ResetArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStore"></a>

```csharp
private void ResetArtifactStore()
```

##### `ResetArtifactStores` <a name="ResetArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStores"></a>

```csharp
private void ResetArtifactStores()
```

##### `ResetDisableInboundStageTransitions` <a name="ResetDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetDisableInboundStageTransitions"></a>

```csharp
private void ResetDisableInboundStageTransitions()
```

##### `ResetExecutionMode` <a name="ResetExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetExecutionMode"></a>

```csharp
private void ResetExecutionMode()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetPipelineType` <a name="ResetPipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetPipelineType"></a>

```csharp
private void ResetPipelineType()
```

##### `ResetRestartExecutionOnUpdate` <a name="ResetRestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetRestartExecutionOnUpdate"></a>

```csharp
private void ResetRestartExecutionOnUpdate()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetTriggers` <a name="ResetTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTriggers"></a>

```csharp
private void ResetTriggers()
```

##### `ResetVariables` <a name="ResetVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetVariables"></a>

```csharp
private void ResetVariables()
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

```csharp
using Io.Cdktn.Providers.Awscc;

CodepipelinePipeline.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CodepipelinePipeline.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CodepipelinePipeline.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CodepipelinePipeline.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a CodepipelinePipeline resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CodepipelinePipeline to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CodepipelinePipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the CodepipelinePipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores">ArtifactStores</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions">DisableInboundStageTransitions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages">Stages</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers">Triggers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables">Variables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version">Version</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput">ArtifactStoreInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput">ArtifactStoresInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput">DisableInboundStageTransitionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput">ExecutionModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput">PipelineTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput">RestartExecutionOnUpdateInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput">StagesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput">TriggersInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput">VariablesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode">ExecutionMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType">PipelineType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate">RestartExecutionOnUpdate</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `ArtifactStore`<sup>Required</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore"></a>

```csharp
public CodepipelinePipelineArtifactStoreOutputReference ArtifactStore { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `ArtifactStores`<sup>Required</sup> <a name="ArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores"></a>

```csharp
public CodepipelinePipelineArtifactStoresList ArtifactStores { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a>

---

##### `DisableInboundStageTransitions`<sup>Required</sup> <a name="DisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions"></a>

```csharp
public CodepipelinePipelineDisableInboundStageTransitionsList DisableInboundStageTransitions { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Stages`<sup>Required</sup> <a name="Stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages"></a>

```csharp
public CodepipelinePipelineStagesList Stages { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags"></a>

```csharp
public CodepipelinePipelineTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a>

---

##### `Triggers`<sup>Required</sup> <a name="Triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers"></a>

```csharp
public CodepipelinePipelineTriggersList Triggers { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a>

---

##### `Variables`<sup>Required</sup> <a name="Variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables"></a>

```csharp
public CodepipelinePipelineVariablesList Variables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a>

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version"></a>

```csharp
public string Version { get; }
```

- *Type:* string

---

##### `ArtifactStoreInput`<sup>Optional</sup> <a name="ArtifactStoreInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStore ArtifactStoreInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---

##### `ArtifactStoresInput`<sup>Optional</sup> <a name="ArtifactStoresInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStores[] ArtifactStoresInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]

---

##### `DisableInboundStageTransitionsInput`<sup>Optional</sup> <a name="DisableInboundStageTransitionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineDisableInboundStageTransitions[] DisableInboundStageTransitionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]

---

##### `ExecutionModeInput`<sup>Optional</sup> <a name="ExecutionModeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput"></a>

```csharp
public string ExecutionModeInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `PipelineTypeInput`<sup>Optional</sup> <a name="PipelineTypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput"></a>

```csharp
public string PipelineTypeInput { get; }
```

- *Type:* string

---

##### `RestartExecutionOnUpdateInput`<sup>Optional</sup> <a name="RestartExecutionOnUpdateInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput"></a>

```csharp
public bool|IResolvable RestartExecutionOnUpdateInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `StagesInput`<sup>Optional</sup> <a name="StagesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStages[] StagesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]

---

##### `TriggersInput`<sup>Optional</sup> <a name="TriggersInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggers[] TriggersInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]

---

##### `VariablesInput`<sup>Optional</sup> <a name="VariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineVariables[] VariablesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]

---

##### `ExecutionMode`<sup>Required</sup> <a name="ExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode"></a>

```csharp
public string ExecutionMode { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `PipelineType`<sup>Required</sup> <a name="PipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType"></a>

```csharp
public string PipelineType { get; }
```

- *Type:* string

---

##### `RestartExecutionOnUpdate`<sup>Required</sup> <a name="RestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate"></a>

```csharp
public bool|IResolvable RestartExecutionOnUpdate { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CodepipelinePipelineArtifactStore <a name="CodepipelinePipelineArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStore {
    CodepipelinePipelineArtifactStoreEncryptionKey EncryptionKey = null,
    string Location = null,
    string Type = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location">Location</a></code> | <code>string</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type">Type</a></code> | <code>string</code> | The type of the artifact store, such as S3. |

---

##### `EncryptionKey`<sup>Optional</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey"></a>

```csharp
public CodepipelinePipelineArtifactStoreEncryptionKey EncryptionKey { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location"></a>

```csharp
public string Location { get; set; }
```

- *Type:* string

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoreEncryptionKey {
    string Id = null,
    string Type = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id">Id</a></code> | <code>string</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type">Type</a></code> | <code>string</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStores <a name="CodepipelinePipelineArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStores {
    CodepipelinePipelineArtifactStoresArtifactStore ArtifactStore = null,
    string Region = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region">Region</a></code> | <code>string</code> | The action declaration's AWS Region, such as us-east-1. |

---

##### `ArtifactStore`<sup>Optional</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore"></a>

```csharp
public CodepipelinePipelineArtifactStoresArtifactStore ArtifactStore { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

### CodepipelinePipelineArtifactStoresArtifactStore <a name="CodepipelinePipelineArtifactStoresArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoresArtifactStore {
    CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey EncryptionKey = null,
    string Location = null,
    string Type = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location">Location</a></code> | <code>string</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type">Type</a></code> | <code>string</code> | The type of the artifact store, such as S3. |

---

##### `EncryptionKey`<sup>Optional</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey"></a>

```csharp
public CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey EncryptionKey { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location"></a>

```csharp
public string Location { get; set; }
```

- *Type:* string

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey {
    string Id = null,
    string Type = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id">Id</a></code> | <code>string</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type">Type</a></code> | <code>string</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineConfig <a name="CodepipelinePipelineConfig" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string RoleArn,
    IResolvable|CodepipelinePipelineStages[] Stages,
    CodepipelinePipelineArtifactStore ArtifactStore = null,
    IResolvable|CodepipelinePipelineArtifactStores[] ArtifactStores = null,
    IResolvable|CodepipelinePipelineDisableInboundStageTransitions[] DisableInboundStageTransitions = null,
    string ExecutionMode = null,
    string Name = null,
    string PipelineType = null,
    bool|IResolvable RestartExecutionOnUpdate = null,
    IResolvable|CodepipelinePipelineTags[] Tags = null,
    IResolvable|CodepipelinePipelineTriggers[] Triggers = null,
    IResolvable|CodepipelinePipelineVariables[] Variables = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn">RoleArn</a></code> | <code>string</code> | The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages">Stages</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]</code> | Represents information about a stage and its definition. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores">ArtifactStores</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]</code> | A mapping of artifactStore objects and their corresponding AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions">DisableInboundStageTransitions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]</code> | Represents the input of a DisableStageTransition action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode">ExecutionMode</a></code> | <code>string</code> | The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name">Name</a></code> | <code>string</code> | The name of the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType">PipelineType</a></code> | <code>string</code> | CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate">RestartExecutionOnUpdate</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Indicates whether to rerun the CodePipeline pipeline after you update it. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]</code> | Specifies the tags applied to the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers">Triggers</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]</code> | The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables">Variables</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]</code> | A list that defines the pipeline variables for a pipeline resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `Stages`<sup>Required</sup> <a name="Stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages"></a>

```csharp
public IResolvable|CodepipelinePipelineStages[] Stages { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]

Represents information about a stage and its definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stages | CodepipelinePipeline#stages}

---

##### `ArtifactStore`<sup>Optional</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore"></a>

```csharp
public CodepipelinePipelineArtifactStore ArtifactStore { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `ArtifactStores`<sup>Optional</sup> <a name="ArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStores[] ArtifactStores { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]

A mapping of artifactStore objects and their corresponding AWS Regions.

There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_stores | CodepipelinePipeline#artifact_stores}

---

##### `DisableInboundStageTransitions`<sup>Optional</sup> <a name="DisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions"></a>

```csharp
public IResolvable|CodepipelinePipelineDisableInboundStageTransitions[] DisableInboundStageTransitions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]

Represents the input of a DisableStageTransition action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#disable_inbound_stage_transitions | CodepipelinePipeline#disable_inbound_stage_transitions}

---

##### `ExecutionMode`<sup>Optional</sup> <a name="ExecutionMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode"></a>

```csharp
public string ExecutionMode { get; set; }
```

- *Type:* string

The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#execution_mode | CodepipelinePipeline#execution_mode}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `PipelineType`<sup>Optional</sup> <a name="PipelineType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType"></a>

```csharp
public string PipelineType { get; set; }
```

- *Type:* string

CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pipeline_type | CodepipelinePipeline#pipeline_type}

---

##### `RestartExecutionOnUpdate`<sup>Optional</sup> <a name="RestartExecutionOnUpdate" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate"></a>

```csharp
public bool|IResolvable RestartExecutionOnUpdate { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Indicates whether to rerun the CodePipeline pipeline after you update it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#restart_execution_on_update | CodepipelinePipeline#restart_execution_on_update}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags"></a>

```csharp
public IResolvable|CodepipelinePipelineTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]

Specifies the tags applied to the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

##### `Triggers`<sup>Optional</sup> <a name="Triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggers[] Triggers { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]

The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#triggers | CodepipelinePipeline#triggers}

---

##### `Variables`<sup>Optional</sup> <a name="Variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables"></a>

```csharp
public IResolvable|CodepipelinePipelineVariables[] Variables { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]

A list that defines the pipeline variables for a pipeline resource.

Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9@-_]+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#variables | CodepipelinePipeline#variables}

---

### CodepipelinePipelineDisableInboundStageTransitions <a name="CodepipelinePipelineDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineDisableInboundStageTransitions {
    string Reason = null,
    string StageName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason">Reason</a></code> | <code>string</code> | The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName">StageName</a></code> | <code>string</code> | The name of the stage where you want to disable the inbound or outbound transition of artifacts. |

---

##### `Reason`<sup>Optional</sup> <a name="Reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason"></a>

```csharp
public string Reason { get; set; }
```

- *Type:* string

The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests.

This message is displayed in the pipeline console UI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#reason | CodepipelinePipeline#reason}

---

##### `StageName`<sup>Optional</sup> <a name="StageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName"></a>

```csharp
public string StageName { get; set; }
```

- *Type:* string

The name of the stage where you want to disable the inbound or outbound transition of artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stage_name | CodepipelinePipeline#stage_name}

---

### CodepipelinePipelineStages <a name="CodepipelinePipelineStages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStages {
    IResolvable|CodepipelinePipelineStagesActions[] Actions,
    string Name,
    CodepipelinePipelineStagesBeforeEntry BeforeEntry = null,
    IResolvable|CodepipelinePipelineStagesBlockers[] Blockers = null,
    CodepipelinePipelineStagesOnFailure OnFailure = null,
    CodepipelinePipelineStagesOnSuccess OnSuccess = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions">Actions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions \| CodepipelinePipeline#actions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name">Name</a></code> | <code>string</code> | The name of the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry">BeforeEntry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a></code> | The method to use before stage runs. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers">Blockers</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers \| CodepipelinePipeline#blockers}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure">OnFailure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | The method to use when a stage has not completed successfully. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess">OnSuccess</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | The method to use when a stage has completed successfully. |

---

##### `Actions`<sup>Required</sup> <a name="Actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActions[] Actions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions | CodepipelinePipeline#actions}.

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `BeforeEntry`<sup>Optional</sup> <a name="BeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry"></a>

```csharp
public CodepipelinePipelineStagesBeforeEntry BeforeEntry { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

The method to use before stage runs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#before_entry | CodepipelinePipeline#before_entry}

---

##### `Blockers`<sup>Optional</sup> <a name="Blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBlockers[] Blockers { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers | CodepipelinePipeline#blockers}.

---

##### `OnFailure`<sup>Optional</sup> <a name="OnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure"></a>

```csharp
public CodepipelinePipelineStagesOnFailure OnFailure { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

The method to use when a stage has not completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_failure | CodepipelinePipeline#on_failure}

---

##### `OnSuccess`<sup>Optional</sup> <a name="OnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess"></a>

```csharp
public CodepipelinePipelineStagesOnSuccess OnSuccess { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

The method to use when a stage has completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_success | CodepipelinePipeline#on_success}

---

### CodepipelinePipelineStagesActions <a name="CodepipelinePipelineStagesActions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActions {
    CodepipelinePipelineStagesActionsActionTypeId ActionTypeId,
    string Name,
    string[] Commands = null,
    string Configuration = null,
    IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables[] EnvironmentVariables = null,
    IResolvable|CodepipelinePipelineStagesActionsInputArtifacts[] InputArtifacts = null,
    string Namespace = null,
    IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts[] OutputArtifacts = null,
    string[] OutputVariables = null,
    string Region = null,
    string RoleArn = null,
    double RunOrder = null,
    double TimeoutInMinutes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId">ActionTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | Represents information about an action type. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name">Name</a></code> | <code>string</code> | The action declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands">Commands</a></code> | <code>string[]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration">Configuration</a></code> | <code>string</code> | The action's configuration. These are key-value pairs that specify input values for an action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables">EnvironmentVariables</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]</code> | The list of environment variables that are input to a compute based action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts">InputArtifacts</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace">Namespace</a></code> | <code>string</code> | The variable namespace associated with the action. All variables produced as output by this action fall under this namespace. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts">OutputArtifacts</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts \| CodepipelinePipeline#output_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables">OutputVariables</a></code> | <code>string[]</code> | The list of variables that are to be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region">Region</a></code> | <code>string</code> | The action declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn">RoleArn</a></code> | <code>string</code> | The ARN of the IAM service role that performs the declared action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder">RunOrder</a></code> | <code>double</code> | The order in which actions are run. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes">TimeoutInMinutes</a></code> | <code>double</code> | A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType. |

---

##### `ActionTypeId`<sup>Required</sup> <a name="ActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId"></a>

```csharp
public CodepipelinePipelineStagesActionsActionTypeId ActionTypeId { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

Represents information about an action type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#action_type_id | CodepipelinePipeline#action_type_id}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The action declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands"></a>

```csharp
public string[] Commands { get; set; }
```

- *Type:* string[]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration"></a>

```csharp
public string Configuration { get; set; }
```

- *Type:* string

The action's configuration. These are key-value pairs that specify input values for an action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables[] EnvironmentVariables { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]

The list of environment variables that are input to a compute based action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#environment_variables | CodepipelinePipeline#environment_variables}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsInputArtifacts[] InputArtifacts { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Namespace`<sup>Optional</sup> <a name="Namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace"></a>

```csharp
public string Namespace { get; set; }
```

- *Type:* string

The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#namespace | CodepipelinePipeline#namespace}

---

##### `OutputArtifacts`<sup>Optional</sup> <a name="OutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts[] OutputArtifacts { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts | CodepipelinePipeline#output_artifacts}.

---

##### `OutputVariables`<sup>Optional</sup> <a name="OutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables"></a>

```csharp
public string[] OutputVariables { get; set; }
```

- *Type:* string[]

The list of variables that are to be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_variables | CodepipelinePipeline#output_variables}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM service role that performs the declared action.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RunOrder`<sup>Optional</sup> <a name="RunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder"></a>

```csharp
public double RunOrder { get; set; }
```

- *Type:* double

The order in which actions are run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#run_order | CodepipelinePipeline#run_order}

---

##### `TimeoutInMinutes`<sup>Optional</sup> <a name="TimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes"></a>

```csharp
public double TimeoutInMinutes { get; set; }
```

- *Type:* double

A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#timeout_in_minutes | CodepipelinePipeline#timeout_in_minutes}

---

### CodepipelinePipelineStagesActionsActionTypeId <a name="CodepipelinePipelineStagesActionsActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsActionTypeId {
    string Category,
    string Owner,
    string Provider,
    string Version
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category">Category</a></code> | <code>string</code> | A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner">Owner</a></code> | <code>string</code> | The creator of the action being called. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider">Provider</a></code> | <code>string</code> | The provider of the service being called by the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version">Version</a></code> | <code>string</code> | A string that describes the action version. |

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category"></a>

```csharp
public string Category { get; set; }
```

- *Type:* string

A category defines what kind of action can be taken in the stage, and constrains the provider type for the action.

Valid categories are limited to one of the values below.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner"></a>

```csharp
public string Owner { get; set; }
```

- *Type:* string

The creator of the action being called.

There are three valid values for the Owner field in the action category section within your pipeline structure: AWS, ThirdParty, and Custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider"></a>

```csharp
public string Provider { get; set; }
```

- *Type:* string

The provider of the service being called by the action.

Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as CodeDeploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version"></a>

```csharp
public string Version { get; set; }
```

- *Type:* string

A string that describes the action version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesActionsEnvironmentVariables <a name="CodepipelinePipelineStagesActionsEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsEnvironmentVariables {
    string Name = null,
    string Type = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name">Name</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type">Type</a></code> | <code>string</code> | The type of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value">Value</a></code> | <code>string</code> | The value of the environment variable. |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

The type of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineStagesActionsInputArtifacts <a name="CodepipelinePipelineStagesActionsInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsInputArtifacts {
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name">Name</a></code> | <code>string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesActionsOutputArtifacts <a name="CodepipelinePipelineStagesActionsOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsOutputArtifacts {
    string[] Files = null,
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files">Files</a></code> | <code>string[]</code> | The files that you want to associate with the output artifact that will be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name">Name</a></code> | <code>string</code> | The name of the output of an artifact, such as "My App". |

---

##### `Files`<sup>Optional</sup> <a name="Files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files"></a>

```csharp
public string[] Files { get; set; }
```

- *Type:* string[]

The files that you want to associate with the output artifact that will be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#files | CodepipelinePipeline#files}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the output of an artifact, such as "My App".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntry <a name="CodepipelinePipelineStagesBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBeforeEntry {
    IResolvable|CodepipelinePipelineStagesBeforeEntryConditions[] Conditions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions">Conditions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions">CodepipelinePipelineStagesBeforeEntryConditions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBeforeEntryConditions[] Conditions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions">CodepipelinePipelineStagesBeforeEntryConditions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesBeforeEntryConditions <a name="CodepipelinePipelineStagesBeforeEntryConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBeforeEntryConditions {
    string Result = null,
    IResolvable|CodepipelinePipelineStagesBeforeEntryConditionsRules[] Rules = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result">Result</a></code> | <code>string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules">Rules</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules">CodepipelinePipelineStagesBeforeEntryConditionsRules</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result"></a>

```csharp
public string Result { get; set; }
```

- *Type:* string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBeforeEntryConditionsRules[] Rules { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules">CodepipelinePipelineStagesBeforeEntryConditionsRules</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesBeforeEntryConditionsRules <a name="CodepipelinePipelineStagesBeforeEntryConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBeforeEntryConditionsRules {
    string[] Commands = null,
    string Configuration = null,
    IResolvable|CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts[] InputArtifacts = null,
    string Name = null,
    string Region = null,
    string RoleArn = null,
    CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId RuleTypeId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands">Commands</a></code> | <code>string[]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration">Configuration</a></code> | <code>string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts">CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name">Name</a></code> | <code>string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region">Region</a></code> | <code>string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn">RoleArn</a></code> | <code>string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands"></a>

```csharp
public string[] Commands { get; set; }
```

- *Type:* string[]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration"></a>

```csharp
public string Configuration { get; set; }
```

- *Type:* string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts[] InputArtifacts { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts">CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId"></a>

```csharp
public CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId RuleTypeId { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts {
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId {
    string Category = null,
    string Owner = null,
    string Provider = null,
    string Version = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category"></a>

```csharp
public string Category { get; set; }
```

- *Type:* string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner"></a>

```csharp
public string Owner { get; set; }
```

- *Type:* string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider"></a>

```csharp
public string Provider { get; set; }
```

- *Type:* string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version"></a>

```csharp
public string Version { get; set; }
```

- *Type:* string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesBlockers <a name="CodepipelinePipelineStagesBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBlockers {
    string Name = null,
    string Type = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name">Name</a></code> | <code>string</code> | Reserved for future use. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type">Type</a></code> | <code>string</code> | Reserved for future use. |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineStagesOnFailure <a name="CodepipelinePipelineStagesOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailure {
    IResolvable|CodepipelinePipelineStagesOnFailureConditions[] Conditions = null,
    string Result = null,
    CodepipelinePipelineStagesOnFailureRetryConfiguration RetryConfiguration = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions">Conditions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result">Result</a></code> | <code>string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration">RetryConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | The configuration that specifies the retry configuration for a stage. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditions[] Conditions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result"></a>

```csharp
public string Result { get; set; }
```

- *Type:* string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `RetryConfiguration`<sup>Optional</sup> <a name="RetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration"></a>

```csharp
public CodepipelinePipelineStagesOnFailureRetryConfiguration RetryConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

The configuration that specifies the retry configuration for a stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_configuration | CodepipelinePipeline#retry_configuration}

---

### CodepipelinePipelineStagesOnFailureConditions <a name="CodepipelinePipelineStagesOnFailureConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditions {
    string Result = null,
    IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules[] Rules = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result">Result</a></code> | <code>string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules">Rules</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result"></a>

```csharp
public string Result { get; set; }
```

- *Type:* string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules[] Rules { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnFailureConditionsRules <a name="CodepipelinePipelineStagesOnFailureConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRules {
    string[] Commands = null,
    string Configuration = null,
    IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts[] InputArtifacts = null,
    string Name = null,
    string Region = null,
    string RoleArn = null,
    CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId RuleTypeId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands">Commands</a></code> | <code>string[]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration">Configuration</a></code> | <code>string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name">Name</a></code> | <code>string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region">Region</a></code> | <code>string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn">RoleArn</a></code> | <code>string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands"></a>

```csharp
public string[] Commands { get; set; }
```

- *Type:* string[]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration"></a>

```csharp
public string Configuration { get; set; }
```

- *Type:* string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts[] InputArtifacts { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId"></a>

```csharp
public CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId RuleTypeId { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts {
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId {
    string Category = null,
    string Owner = null,
    string Provider = null,
    string Version = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category"></a>

```csharp
public string Category { get; set; }
```

- *Type:* string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner"></a>

```csharp
public string Owner { get; set; }
```

- *Type:* string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider"></a>

```csharp
public string Provider { get; set; }
```

- *Type:* string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version"></a>

```csharp
public string Version { get; set; }
```

- *Type:* string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesOnFailureRetryConfiguration <a name="CodepipelinePipelineStagesOnFailureRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureRetryConfiguration {
    string RetryMode = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode">RetryMode</a></code> | <code>string</code> | The specified retry mode type for the given stage. |

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode"></a>

```csharp
public string RetryMode { get; set; }
```

- *Type:* string

The specified retry mode type for the given stage.

FAILED_ACTIONS will retry only the failed actions. ALL_ACTIONS will retry both failed and successful

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_mode | CodepipelinePipeline#retry_mode}

---

### CodepipelinePipelineStagesOnSuccess <a name="CodepipelinePipelineStagesOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccess {
    IResolvable|CodepipelinePipelineStagesOnSuccessConditions[] Conditions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions">Conditions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `Conditions`<sup>Optional</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccessConditions[] Conditions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesOnSuccessConditions <a name="CodepipelinePipelineStagesOnSuccessConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccessConditions {
    string Result = null,
    IResolvable|CodepipelinePipelineStagesOnSuccessConditionsRules[] Rules = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result">Result</a></code> | <code>string</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules">Rules</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules">CodepipelinePipelineStagesOnSuccessConditionsRules</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `Result`<sup>Optional</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result"></a>

```csharp
public string Result { get; set; }
```

- *Type:* string

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `Rules`<sup>Optional</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccessConditionsRules[] Rules { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules">CodepipelinePipelineStagesOnSuccessConditionsRules</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnSuccessConditionsRules <a name="CodepipelinePipelineStagesOnSuccessConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccessConditionsRules {
    string[] Commands = null,
    string Configuration = null,
    IResolvable|CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts[] InputArtifacts = null,
    string Name = null,
    string Region = null,
    string RoleArn = null,
    CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId RuleTypeId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands">Commands</a></code> | <code>string[]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration">Configuration</a></code> | <code>string</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts">InputArtifacts</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name">Name</a></code> | <code>string</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region">Region</a></code> | <code>string</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn">RoleArn</a></code> | <code>string</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `Commands`<sup>Optional</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands"></a>

```csharp
public string[] Commands { get; set; }
```

- *Type:* string[]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `Configuration`<sup>Optional</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration"></a>

```csharp
public string Configuration { get; set; }
```

- *Type:* string

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `InputArtifacts`<sup>Optional</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts[] InputArtifacts { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `RuleTypeId`<sup>Optional</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId"></a>

```csharp
public CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId RuleTypeId { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts {
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name">Name</a></code> | <code>string</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId {
    string Category = null,
    string Owner = null,
    string Provider = null,
    string Version = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category">Category</a></code> | <code>string</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner">Owner</a></code> | <code>string</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider">Provider</a></code> | <code>string</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version">Version</a></code> | <code>string</code> | A string that describes the rule version. |

---

##### `Category`<sup>Optional</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category"></a>

```csharp
public string Category { get; set; }
```

- *Type:* string

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner"></a>

```csharp
public string Owner { get; set; }
```

- *Type:* string

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider"></a>

```csharp
public string Provider { get; set; }
```

- *Type:* string

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version"></a>

```csharp
public string Version { get; set; }
```

- *Type:* string

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineTags <a name="CodepipelinePipelineTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key">Key</a></code> | <code>string</code> | The tag's key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value">Value</a></code> | <code>string</code> | The tag's value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The tag's key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#key | CodepipelinePipeline#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The tag's value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineTriggers <a name="CodepipelinePipelineTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggers {
    CodepipelinePipelineTriggersGitConfiguration GitConfiguration = null,
    string ProviderType = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration">GitConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | A type of trigger configuration for Git-based source actions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType">ProviderType</a></code> | <code>string</code> | The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration. |

---

##### `GitConfiguration`<sup>Optional</sup> <a name="GitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration"></a>

```csharp
public CodepipelinePipelineTriggersGitConfiguration GitConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

A type of trigger configuration for Git-based source actions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#git_configuration | CodepipelinePipeline#git_configuration}

---

##### `ProviderType`<sup>Optional</sup> <a name="ProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType"></a>

```csharp
public string ProviderType { get; set; }
```

- *Type:* string

The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider_type | CodepipelinePipeline#provider_type}

---

### CodepipelinePipelineTriggersGitConfiguration <a name="CodepipelinePipelineTriggersGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfiguration {
    IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest[] PullRequest = null,
    IResolvable|CodepipelinePipelineTriggersGitConfigurationPush[] Push = null,
    string SourceActionName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest">PullRequest</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]</code> | The field where the repository event that will start the pipeline is specified as pull requests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push">Push</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]</code> | The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName">SourceActionName</a></code> | <code>string</code> | The name of the pipeline source action where the trigger configuration, such as Git tags, is specified. |

---

##### `PullRequest`<sup>Optional</sup> <a name="PullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest[] PullRequest { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]

The field where the repository event that will start the pipeline is specified as pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pull_request | CodepipelinePipeline#pull_request}

---

##### `Push`<sup>Optional</sup> <a name="Push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPush[] Push { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]

The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#push | CodepipelinePipeline#push}

---

##### `SourceActionName`<sup>Optional</sup> <a name="SourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName"></a>

```csharp
public string SourceActionName { get; set; }
```

- *Type:* string

The name of the pipeline source action where the trigger configuration, such as Git tags, is specified.

The trigger configuration will start the pipeline upon the specified change only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#source_action_name | CodepipelinePipeline#source_action_name}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequest <a name="CodepipelinePipelineTriggersGitConfigurationPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPullRequest {
    CodepipelinePipelineTriggersGitConfigurationPullRequestBranches Branches = null,
    string[] Events = null,
    CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths FilePaths = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events">Events</a></code> | <code>string[]</code> | The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |

---

##### `Branches`<sup>Optional</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPullRequestBranches Branches { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `Events`<sup>Optional</sup> <a name="Events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events"></a>

```csharp
public string[] Events { get; set; }
```

- *Type:* string[]

The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#events | CodepipelinePipeline#events}

---

##### `FilePaths`<sup>Optional</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths FilePaths { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestBranches <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPullRequestBranches {
    string[] Excludes = null,
    string[] Includes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes">Excludes</a></code> | <code>string[]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes">Includes</a></code> | <code>string[]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes"></a>

```csharp
public string[] Excludes { get; set; }
```

- *Type:* string[]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes"></a>

```csharp
public string[] Includes { get; set; }
```

- *Type:* string[]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths {
    string[] Excludes = null,
    string[] Includes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes">Excludes</a></code> | <code>string[]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes">Includes</a></code> | <code>string[]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes"></a>

```csharp
public string[] Excludes { get; set; }
```

- *Type:* string[]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes"></a>

```csharp
public string[] Includes { get; set; }
```

- *Type:* string[]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPush <a name="CodepipelinePipelineTriggersGitConfigurationPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPush {
    CodepipelinePipelineTriggersGitConfigurationPushBranches Branches = null,
    CodepipelinePipelineTriggersGitConfigurationPushFilePaths FilePaths = null,
    CodepipelinePipelineTriggersGitConfigurationPushTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline. |

---

##### `Branches`<sup>Optional</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushBranches Branches { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `FilePaths`<sup>Optional</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushFilePaths FilePaths { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

### CodepipelinePipelineTriggersGitConfigurationPushBranches <a name="CodepipelinePipelineTriggersGitConfigurationPushBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushBranches {
    string[] Excludes = null,
    string[] Includes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes">Excludes</a></code> | <code>string[]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes">Includes</a></code> | <code>string[]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes"></a>

```csharp
public string[] Excludes { get; set; }
```

- *Type:* string[]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes"></a>

```csharp
public string[] Includes { get; set; }
```

- *Type:* string[]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPushFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushFilePaths {
    string[] Excludes = null,
    string[] Includes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes">Excludes</a></code> | <code>string[]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes">Includes</a></code> | <code>string[]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes"></a>

```csharp
public string[] Excludes { get; set; }
```

- *Type:* string[]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes"></a>

```csharp
public string[] Includes { get; set; }
```

- *Type:* string[]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushTags <a name="CodepipelinePipelineTriggersGitConfigurationPushTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushTags {
    string[] Excludes = null,
    string[] Includes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes">Excludes</a></code> | <code>string[]</code> | The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes">Includes</a></code> | <code>string[]</code> | The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline. |

---

##### `Excludes`<sup>Optional</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes"></a>

```csharp
public string[] Excludes { get; set; }
```

- *Type:* string[]

The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `Includes`<sup>Optional</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes"></a>

```csharp
public string[] Includes { get; set; }
```

- *Type:* string[]

The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineVariables <a name="CodepipelinePipelineVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineVariables {
    string DefaultValue = null,
    string Description = null,
    string Name = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue">DefaultValue</a></code> | <code>string</code> | The value of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description">Description</a></code> | <code>string</code> | The description of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name">Name</a></code> | <code>string</code> | The name of a pipeline-level variable. |

---

##### `DefaultValue`<sup>Optional</sup> <a name="DefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue"></a>

```csharp
public string DefaultValue { get; set; }
```

- *Type:* string

The value of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#default_value | CodepipelinePipeline#default_value}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description"></a>

```csharp
public string Description { get; set; }
```

- *Type:* string

The description of a pipeline-level variable.

It's used to add additional context about the variable, and not being used at time when pipeline executes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#description | CodepipelinePipeline#description}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference <a name="CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetId` <a name="ResetId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetId"></a>

```csharp
private void ResetId()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetType"></a>

```csharp
private void ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStoreEncryptionKey InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---


### CodepipelinePipelineArtifactStoreOutputReference <a name="CodepipelinePipelineArtifactStoreOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoreOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEncryptionKey` <a name="PutEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey"></a>

```csharp
private void PutEncryptionKey(CodepipelinePipelineArtifactStoreEncryptionKey Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---

##### `ResetEncryptionKey` <a name="ResetEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetEncryptionKey"></a>

```csharp
private void ResetEncryptionKey()
```

##### `ResetLocation` <a name="ResetLocation" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetLocation"></a>

```csharp
private void ResetLocation()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetType"></a>

```csharp
private void ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey">EncryptionKey</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput">EncryptionKeyInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput">LocationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location">Location</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `EncryptionKey`<sup>Required</sup> <a name="EncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey"></a>

```csharp
public CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference EncryptionKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a>

---

##### `EncryptionKeyInput`<sup>Optional</sup> <a name="EncryptionKeyInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStoreEncryptionKey EncryptionKeyInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---

##### `LocationInput`<sup>Optional</sup> <a name="LocationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput"></a>

```csharp
public string LocationInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `Location`<sup>Required</sup> <a name="Location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location"></a>

```csharp
public string Location { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStore InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---


### CodepipelinePipelineArtifactStoresList <a name="CodepipelinePipelineArtifactStoresList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoresList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get"></a>

```csharp
private CodepipelinePipelineArtifactStoresOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStores[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>[]

---


### CodepipelinePipelineArtifactStoresOutputReference <a name="CodepipelinePipelineArtifactStoresOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineArtifactStoresOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutArtifactStore` <a name="PutArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore"></a>

```csharp
private void PutArtifactStore(CodepipelinePipelineArtifactStoresArtifactStore Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

---

##### `ResetArtifactStore` <a name="ResetArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetArtifactStore"></a>

```csharp
private void ResetArtifactStore()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetRegion"></a>

```csharp
private void ResetRegion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore">ArtifactStore</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput">ArtifactStoreInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region">Region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ArtifactStore`<sup>Required</sup> <a name="ArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore"></a>

```csharp
public CodepipelinePipelineArtifactStoreOutputReference ArtifactStore { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `ArtifactStoreInput`<sup>Optional</sup> <a name="ArtifactStoreInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStoresArtifactStore ArtifactStoreInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineArtifactStores InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>

---


### CodepipelinePipelineDisableInboundStageTransitionsList <a name="CodepipelinePipelineDisableInboundStageTransitionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineDisableInboundStageTransitionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get"></a>

```csharp
private CodepipelinePipelineDisableInboundStageTransitionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineDisableInboundStageTransitions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>[]

---


### CodepipelinePipelineDisableInboundStageTransitionsOutputReference <a name="CodepipelinePipelineDisableInboundStageTransitionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineDisableInboundStageTransitionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetReason` <a name="ResetReason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetReason"></a>

```csharp
private void ResetReason()
```

##### `ResetStageName` <a name="ResetStageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetStageName"></a>

```csharp
private void ResetStageName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput">ReasonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput">StageNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason">Reason</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName">StageName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ReasonInput`<sup>Optional</sup> <a name="ReasonInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput"></a>

```csharp
public string ReasonInput { get; }
```

- *Type:* string

---

##### `StageNameInput`<sup>Optional</sup> <a name="StageNameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput"></a>

```csharp
public string StageNameInput { get; }
```

- *Type:* string

---

##### `Reason`<sup>Required</sup> <a name="Reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason"></a>

```csharp
public string Reason { get; }
```

- *Type:* string

---

##### `StageName`<sup>Required</sup> <a name="StageName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName"></a>

```csharp
public string StageName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineDisableInboundStageTransitions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>

---


### CodepipelinePipelineStagesActionsActionTypeIdOutputReference <a name="CodepipelinePipelineStagesActionsActionTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsActionTypeIdOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput">CategoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput">OwnerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput">ProviderInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput">VersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category">Category</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner">Owner</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider">Provider</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version">Version</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CategoryInput`<sup>Optional</sup> <a name="CategoryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput"></a>

```csharp
public string CategoryInput { get; }
```

- *Type:* string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput"></a>

```csharp
public string OwnerInput { get; }
```

- *Type:* string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput"></a>

```csharp
public string ProviderInput { get; }
```

- *Type:* string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput"></a>

```csharp
public string VersionInput { get; }
```

- *Type:* string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category"></a>

```csharp
public string Category { get; }
```

- *Type:* string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner"></a>

```csharp
public string Owner { get; }
```

- *Type:* string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider"></a>

```csharp
public string Provider { get; }
```

- *Type:* string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version"></a>

```csharp
public string Version { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsActionTypeId InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesList <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsEnvironmentVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get"></a>

```csharp
private CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetType"></a>

```csharp
private void ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>

---


### CodepipelinePipelineStagesActionsInputArtifactsList <a name="CodepipelinePipelineStagesActionsInputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsInputArtifactsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get"></a>

```csharp
private CodepipelinePipelineStagesActionsInputArtifactsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsInputArtifacts[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]

---


### CodepipelinePipelineStagesActionsInputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsInputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsInputArtifactsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resetName"></a>

```csharp
private void ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsInputArtifacts InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>

---


### CodepipelinePipelineStagesActionsList <a name="CodepipelinePipelineStagesActionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get"></a>

```csharp
private CodepipelinePipelineStagesActionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]

---


### CodepipelinePipelineStagesActionsOutputArtifactsList <a name="CodepipelinePipelineStagesActionsOutputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsOutputArtifactsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get"></a>

```csharp
private CodepipelinePipelineStagesActionsOutputArtifactsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]

---


### CodepipelinePipelineStagesActionsOutputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsOutputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsOutputArtifactsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetFiles` <a name="ResetFiles" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetFiles"></a>

```csharp
private void ResetFiles()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetName"></a>

```csharp
private void ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput">FilesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files">Files</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FilesInput`<sup>Optional</sup> <a name="FilesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput"></a>

```csharp
public string[] FilesInput { get; }
```

- *Type:* string[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Files`<sup>Required</sup> <a name="Files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files"></a>

```csharp
public string[] Files { get; }
```

- *Type:* string[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>

---


### CodepipelinePipelineStagesActionsOutputReference <a name="CodepipelinePipelineStagesActionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesActionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutActionTypeId` <a name="PutActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId"></a>

```csharp
private void PutActionTypeId(CodepipelinePipelineStagesActionsActionTypeId Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables"></a>

```csharp
private void PutEnvironmentVariables(IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]

---

##### `PutInputArtifacts` <a name="PutInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts"></a>

```csharp
private void PutInputArtifacts(IResolvable|CodepipelinePipelineStagesActionsInputArtifacts[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]

---

##### `PutOutputArtifacts` <a name="PutOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts"></a>

```csharp
private void PutOutputArtifacts(IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]

---

##### `ResetCommands` <a name="ResetCommands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetCommands"></a>

```csharp
private void ResetCommands()
```

##### `ResetConfiguration` <a name="ResetConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetConfiguration"></a>

```csharp
private void ResetConfiguration()
```

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetEnvironmentVariables"></a>

```csharp
private void ResetEnvironmentVariables()
```

##### `ResetInputArtifacts` <a name="ResetInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetInputArtifacts"></a>

```csharp
private void ResetInputArtifacts()
```

##### `ResetNamespace` <a name="ResetNamespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetNamespace"></a>

```csharp
private void ResetNamespace()
```

##### `ResetOutputArtifacts` <a name="ResetOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputArtifacts"></a>

```csharp
private void ResetOutputArtifacts()
```

##### `ResetOutputVariables` <a name="ResetOutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputVariables"></a>

```csharp
private void ResetOutputVariables()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRegion"></a>

```csharp
private void ResetRegion()
```

##### `ResetRoleArn` <a name="ResetRoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRoleArn"></a>

```csharp
private void ResetRoleArn()
```

##### `ResetRunOrder` <a name="ResetRunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRunOrder"></a>

```csharp
private void ResetRunOrder()
```

##### `ResetTimeoutInMinutes` <a name="ResetTimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetTimeoutInMinutes"></a>

```csharp
private void ResetTimeoutInMinutes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId">ActionTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts">InputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts">OutputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput">ActionTypeIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput">CommandsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput">ConfigurationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput">InputArtifactsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput">NamespaceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput">OutputArtifactsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput">OutputVariablesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput">RunOrderInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput">TimeoutInMinutesInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands">Commands</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration">Configuration</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace">Namespace</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables">OutputVariables</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region">Region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder">RunOrder</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes">TimeoutInMinutes</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionTypeId`<sup>Required</sup> <a name="ActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId"></a>

```csharp
public CodepipelinePipelineStagesActionsActionTypeIdOutputReference ActionTypeId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a>

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables"></a>

```csharp
public CodepipelinePipelineStagesActionsEnvironmentVariablesList EnvironmentVariables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a>

---

##### `InputArtifacts`<sup>Required</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts"></a>

```csharp
public CodepipelinePipelineStagesActionsInputArtifactsList InputArtifacts { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `OutputArtifacts`<sup>Required</sup> <a name="OutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts"></a>

```csharp
public CodepipelinePipelineStagesActionsOutputArtifactsList OutputArtifacts { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a>

---

##### `ActionTypeIdInput`<sup>Optional</sup> <a name="ActionTypeIdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsActionTypeId ActionTypeIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---

##### `CommandsInput`<sup>Optional</sup> <a name="CommandsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput"></a>

```csharp
public string[] CommandsInput { get; }
```

- *Type:* string[]

---

##### `ConfigurationInput`<sup>Optional</sup> <a name="ConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput"></a>

```csharp
public string ConfigurationInput { get; }
```

- *Type:* string

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsEnvironmentVariables[] EnvironmentVariablesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>[]

---

##### `InputArtifactsInput`<sup>Optional</sup> <a name="InputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsInputArtifacts[] InputArtifactsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `NamespaceInput`<sup>Optional</sup> <a name="NamespaceInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput"></a>

```csharp
public string NamespaceInput { get; }
```

- *Type:* string

---

##### `OutputArtifactsInput`<sup>Optional</sup> <a name="OutputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActionsOutputArtifacts[] OutputArtifactsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>[]

---

##### `OutputVariablesInput`<sup>Optional</sup> <a name="OutputVariablesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput"></a>

```csharp
public string[] OutputVariablesInput { get; }
```

- *Type:* string[]

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `RunOrderInput`<sup>Optional</sup> <a name="RunOrderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput"></a>

```csharp
public double RunOrderInput { get; }
```

- *Type:* double

---

##### `TimeoutInMinutesInput`<sup>Optional</sup> <a name="TimeoutInMinutesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput"></a>

```csharp
public double TimeoutInMinutesInput { get; }
```

- *Type:* double

---

##### `Commands`<sup>Required</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands"></a>

```csharp
public string[] Commands { get; }
```

- *Type:* string[]

---

##### `Configuration`<sup>Required</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration"></a>

```csharp
public string Configuration { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Namespace`<sup>Required</sup> <a name="Namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace"></a>

```csharp
public string Namespace { get; }
```

- *Type:* string

---

##### `OutputVariables`<sup>Required</sup> <a name="OutputVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables"></a>

```csharp
public string[] OutputVariables { get; }
```

- *Type:* string[]

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `RunOrder`<sup>Required</sup> <a name="RunOrder" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder"></a>

```csharp
public double RunOrder { get; }
```

- *Type:* double

---

##### `TimeoutInMinutes`<sup>Required</sup> <a name="TimeoutInMinutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes"></a>

```csharp
public double TimeoutInMinutes { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>

---


### CodepipelinePipelineStagesBlockersList <a name="CodepipelinePipelineStagesBlockersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBlockersList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get"></a>

```csharp
private CodepipelinePipelineStagesBlockersOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBlockers[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]

---


### CodepipelinePipelineStagesBlockersOutputReference <a name="CodepipelinePipelineStagesBlockersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesBlockersOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetType"></a>

```csharp
private void ResetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBlockers InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>

---


### CodepipelinePipelineStagesList <a name="CodepipelinePipelineStagesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get"></a>

```csharp
private CodepipelinePipelineStagesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStages[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>[]

---


### CodepipelinePipelineStagesOnFailureConditionsList <a name="CodepipelinePipelineStagesOnFailureConditionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get"></a>

```csharp
private CodepipelinePipelineStagesOnFailureConditionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]

---


### CodepipelinePipelineStagesOnFailureConditionsOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutRules` <a name="PutRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules"></a>

```csharp
private void PutRules(IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]

---

##### `ResetResult` <a name="ResetResult" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetResult"></a>

```csharp
private void ResetResult()
```

##### `ResetRules` <a name="ResetRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetRules"></a>

```csharp
private void ResetRules()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules">Rules</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput">ResultInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput">RulesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result">Result</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Rules`<sup>Required</sup> <a name="Rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules"></a>

```csharp
public CodepipelinePipelineStagesOnFailureConditionsRulesList Rules { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a>

---

##### `ResultInput`<sup>Optional</sup> <a name="ResultInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput"></a>

```csharp
public string ResultInput { get; }
```

- *Type:* string

---

##### `RulesInput`<sup>Optional</sup> <a name="RulesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules[] RulesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]

---

##### `Result`<sup>Required</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result"></a>

```csharp
public string Result { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>

---


### CodepipelinePipelineStagesOnFailureConditionsRulesList <a name="CodepipelinePipelineStagesOnFailureConditionsRulesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRulesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get"></a>

```csharp
private CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>[]

---


### CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutInputArtifacts` <a name="PutInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts"></a>

```csharp
private void PutInputArtifacts(IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>[]

---

##### `PutRuleTypeId` <a name="PutRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId"></a>

```csharp
private void PutRuleTypeId(CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---

##### `ResetCommands` <a name="ResetCommands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetCommands"></a>

```csharp
private void ResetCommands()
```

##### `ResetConfiguration` <a name="ResetConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetConfiguration"></a>

```csharp
private void ResetConfiguration()
```

##### `ResetInputArtifacts` <a name="ResetInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetInputArtifacts"></a>

```csharp
private void ResetInputArtifacts()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRegion"></a>

```csharp
private void ResetRegion()
```

##### `ResetRoleArn` <a name="ResetRoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRoleArn"></a>

```csharp
private void ResetRoleArn()
```

##### `ResetRuleTypeId` <a name="ResetRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRuleTypeId"></a>

```csharp
private void ResetRuleTypeId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts">InputArtifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId">RuleTypeId</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput">CommandsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput">ConfigurationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput">InputArtifactsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput">RuleTypeIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands">Commands</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration">Configuration</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region">Region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InputArtifacts`<sup>Required</sup> <a name="InputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts"></a>

```csharp
public CodepipelinePipelineStagesActionsInputArtifactsList InputArtifacts { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `RuleTypeId`<sup>Required</sup> <a name="RuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId"></a>

```csharp
public CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference RuleTypeId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a>

---

##### `CommandsInput`<sup>Optional</sup> <a name="CommandsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput"></a>

```csharp
public string[] CommandsInput { get; }
```

- *Type:* string[]

---

##### `ConfigurationInput`<sup>Optional</sup> <a name="ConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput"></a>

```csharp
public string ConfigurationInput { get; }
```

- *Type:* string

---

##### `InputArtifactsInput`<sup>Optional</sup> <a name="InputArtifactsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts[] InputArtifactsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `RuleTypeIdInput`<sup>Optional</sup> <a name="RuleTypeIdInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId RuleTypeIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---

##### `Commands`<sup>Required</sup> <a name="Commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands"></a>

```csharp
public string[] Commands { get; }
```

- *Type:* string[]

---

##### `Configuration`<sup>Required</sup> <a name="Configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration"></a>

```csharp
public string Configuration { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRules InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>

---


### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCategory` <a name="ResetCategory" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetCategory"></a>

```csharp
private void ResetCategory()
```

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetOwner"></a>

```csharp
private void ResetOwner()
```

##### `ResetProvider` <a name="ResetProvider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetProvider"></a>

```csharp
private void ResetProvider()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetVersion"></a>

```csharp
private void ResetVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput">CategoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput">OwnerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput">ProviderInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput">VersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category">Category</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner">Owner</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider">Provider</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version">Version</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CategoryInput`<sup>Optional</sup> <a name="CategoryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput"></a>

```csharp
public string CategoryInput { get; }
```

- *Type:* string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput"></a>

```csharp
public string OwnerInput { get; }
```

- *Type:* string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput"></a>

```csharp
public string ProviderInput { get; }
```

- *Type:* string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput"></a>

```csharp
public string VersionInput { get; }
```

- *Type:* string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category"></a>

```csharp
public string Category { get; }
```

- *Type:* string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner"></a>

```csharp
public string Owner { get; }
```

- *Type:* string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider"></a>

```csharp
public string Provider { get; }
```

- *Type:* string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version"></a>

```csharp
public string Version { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---


### CodepipelinePipelineStagesOnFailureOutputReference <a name="CodepipelinePipelineStagesOnFailureOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConditions` <a name="PutConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions"></a>

```csharp
private void PutConditions(IResolvable|CodepipelinePipelineStagesOnFailureConditions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]

---

##### `PutRetryConfiguration` <a name="PutRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration"></a>

```csharp
private void PutRetryConfiguration(CodepipelinePipelineStagesOnFailureRetryConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---

##### `ResetConditions` <a name="ResetConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetConditions"></a>

```csharp
private void ResetConditions()
```

##### `ResetResult` <a name="ResetResult" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetResult"></a>

```csharp
private void ResetResult()
```

##### `ResetRetryConfiguration` <a name="ResetRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetRetryConfiguration"></a>

```csharp
private void ResetRetryConfiguration()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions">Conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration">RetryConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput">ConditionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput">ResultInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput">RetryConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result">Result</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Conditions`<sup>Required</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions"></a>

```csharp
public CodepipelinePipelineStagesOnFailureConditionsList Conditions { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `RetryConfiguration`<sup>Required</sup> <a name="RetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration"></a>

```csharp
public CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference RetryConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a>

---

##### `ConditionsInput`<sup>Optional</sup> <a name="ConditionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureConditions[] ConditionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>[]

---

##### `ResultInput`<sup>Optional</sup> <a name="ResultInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput"></a>

```csharp
public string ResultInput { get; }
```

- *Type:* string

---

##### `RetryConfigurationInput`<sup>Optional</sup> <a name="RetryConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureRetryConfiguration RetryConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---

##### `Result`<sup>Required</sup> <a name="Result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result"></a>

```csharp
public string Result { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailure InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---


### CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference <a name="CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRetryMode` <a name="ResetRetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resetRetryMode"></a>

```csharp
private void ResetRetryMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput">RetryModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode">RetryMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `RetryModeInput`<sup>Optional</sup> <a name="RetryModeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput"></a>

```csharp
public string RetryModeInput { get; }
```

- *Type:* string

---

##### `RetryMode`<sup>Required</sup> <a name="RetryMode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode"></a>

```csharp
public string RetryMode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailureRetryConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---


### CodepipelinePipelineStagesOnSuccessOutputReference <a name="CodepipelinePipelineStagesOnSuccessOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOnSuccessOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutConditions` <a name="PutConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions"></a>

```csharp
private void PutConditions(IResolvable|CodepipelinePipelineStagesOnSuccessConditions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>[]

---

##### `ResetConditions` <a name="ResetConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resetConditions"></a>

```csharp
private void ResetConditions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions">Conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput">ConditionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Conditions`<sup>Required</sup> <a name="Conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions"></a>

```csharp
public CodepipelinePipelineStagesOnFailureConditionsList Conditions { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `ConditionsInput`<sup>Optional</sup> <a name="ConditionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccessConditions[] ConditionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccess InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---


### CodepipelinePipelineStagesOutputReference <a name="CodepipelinePipelineStagesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineStagesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutActions` <a name="PutActions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions"></a>

```csharp
private void PutActions(IResolvable|CodepipelinePipelineStagesActions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]

---

##### `PutBeforeEntry` <a name="PutBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry"></a>

```csharp
private void PutBeforeEntry(CodepipelinePipelineStagesBeforeEntry Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

---

##### `PutBlockers` <a name="PutBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers"></a>

```csharp
private void PutBlockers(IResolvable|CodepipelinePipelineStagesBlockers[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]

---

##### `PutOnFailure` <a name="PutOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure"></a>

```csharp
private void PutOnFailure(CodepipelinePipelineStagesOnFailure Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---

##### `PutOnSuccess` <a name="PutOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess"></a>

```csharp
private void PutOnSuccess(CodepipelinePipelineStagesOnSuccess Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---

##### `ResetBeforeEntry` <a name="ResetBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBeforeEntry"></a>

```csharp
private void ResetBeforeEntry()
```

##### `ResetBlockers` <a name="ResetBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBlockers"></a>

```csharp
private void ResetBlockers()
```

##### `ResetOnFailure` <a name="ResetOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnFailure"></a>

```csharp
private void ResetOnFailure()
```

##### `ResetOnSuccess` <a name="ResetOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnSuccess"></a>

```csharp
private void ResetOnSuccess()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions">Actions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry">BeforeEntry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers">Blockers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure">OnFailure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess">OnSuccess</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput">ActionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput">BeforeEntryInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput">BlockersInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput">OnFailureInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput">OnSuccessInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Actions`<sup>Required</sup> <a name="Actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions"></a>

```csharp
public CodepipelinePipelineStagesActionsList Actions { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a>

---

##### `BeforeEntry`<sup>Required</sup> <a name="BeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry"></a>

```csharp
public CodepipelinePipelineStagesOnSuccessOutputReference BeforeEntry { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `Blockers`<sup>Required</sup> <a name="Blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers"></a>

```csharp
public CodepipelinePipelineStagesBlockersList Blockers { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a>

---

##### `OnFailure`<sup>Required</sup> <a name="OnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure"></a>

```csharp
public CodepipelinePipelineStagesOnFailureOutputReference OnFailure { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a>

---

##### `OnSuccess`<sup>Required</sup> <a name="OnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess"></a>

```csharp
public CodepipelinePipelineStagesOnSuccessOutputReference OnSuccess { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `ActionsInput`<sup>Optional</sup> <a name="ActionsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesActions[] ActionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>[]

---

##### `BeforeEntryInput`<sup>Optional</sup> <a name="BeforeEntryInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBeforeEntry BeforeEntryInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

---

##### `BlockersInput`<sup>Optional</sup> <a name="BlockersInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesBlockers[] BlockersInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `OnFailureInput`<sup>Optional</sup> <a name="OnFailureInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnFailure OnFailureInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---

##### `OnSuccessInput`<sup>Optional</sup> <a name="OnSuccessInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput"></a>

```csharp
public IResolvable|CodepipelinePipelineStagesOnSuccess OnSuccessInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineStages InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>

---


### CodepipelinePipelineTagsList <a name="CodepipelinePipelineTagsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get"></a>

```csharp
private CodepipelinePipelineTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>[]

---


### CodepipelinePipelineTagsOutputReference <a name="CodepipelinePipelineTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>

---


### CodepipelinePipelineTriggersGitConfigurationOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPullRequest` <a name="PutPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest"></a>

```csharp
private void PutPullRequest(IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]

---

##### `PutPush` <a name="PutPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush"></a>

```csharp
private void PutPush(IResolvable|CodepipelinePipelineTriggersGitConfigurationPush[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]

---

##### `ResetPullRequest` <a name="ResetPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPullRequest"></a>

```csharp
private void ResetPullRequest()
```

##### `ResetPush` <a name="ResetPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPush"></a>

```csharp
private void ResetPush()
```

##### `ResetSourceActionName` <a name="ResetSourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetSourceActionName"></a>

```csharp
private void ResetSourceActionName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest">PullRequest</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push">Push</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput">PullRequestInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput">PushInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput">SourceActionNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName">SourceActionName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `PullRequest`<sup>Required</sup> <a name="PullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPullRequestList PullRequest { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a>

---

##### `Push`<sup>Required</sup> <a name="Push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushList Push { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a>

---

##### `PullRequestInput`<sup>Optional</sup> <a name="PullRequestInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest[] PullRequestInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]

---

##### `PushInput`<sup>Optional</sup> <a name="PushInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPush[] PushInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]

---

##### `SourceActionNameInput`<sup>Optional</sup> <a name="SourceActionNameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput"></a>

```csharp
public string SourceActionNameInput { get; }
```

- *Type:* string

---

##### `SourceActionName`<sup>Required</sup> <a name="SourceActionName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName"></a>

```csharp
public string SourceActionName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestList <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPullRequestList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get"></a>

```csharp
private CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>[]

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBranches` <a name="PutBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches"></a>

```csharp
private void PutBranches(CodepipelinePipelineTriggersGitConfigurationPullRequestBranches Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

---

##### `PutFilePaths` <a name="PutFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths"></a>

```csharp
private void PutFilePaths(CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

---

##### `ResetBranches` <a name="ResetBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetBranches"></a>

```csharp
private void ResetBranches()
```

##### `ResetEvents` <a name="ResetEvents" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetEvents"></a>

```csharp
private void ResetEvents()
```

##### `ResetFilePaths` <a name="ResetFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetFilePaths"></a>

```csharp
private void ResetFilePaths()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput">BranchesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput">EventsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput">FilePathsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events">Events</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Branches`<sup>Required</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference Branches { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `FilePaths`<sup>Required</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference FilePaths { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `BranchesInput`<sup>Optional</sup> <a name="BranchesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequestBranches BranchesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

---

##### `EventsInput`<sup>Optional</sup> <a name="EventsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput"></a>

```csharp
public string[] EventsInput { get; }
```

- *Type:* string[]

---

##### `FilePathsInput`<sup>Optional</sup> <a name="FilePathsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths FilePathsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

---

##### `Events`<sup>Required</sup> <a name="Events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events"></a>

```csharp
public string[] Events { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPullRequest InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>

---


### CodepipelinePipelineTriggersGitConfigurationPushList <a name="CodepipelinePipelineTriggersGitConfigurationPushList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get"></a>

```csharp
private CodepipelinePipelineTriggersGitConfigurationPushOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPush[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>[]

---


### CodepipelinePipelineTriggersGitConfigurationPushOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBranches` <a name="PutBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches"></a>

```csharp
private void PutBranches(CodepipelinePipelineTriggersGitConfigurationPushBranches Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

---

##### `PutFilePaths` <a name="PutFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths"></a>

```csharp
private void PutFilePaths(CodepipelinePipelineTriggersGitConfigurationPushFilePaths Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags"></a>

```csharp
private void PutTags(CodepipelinePipelineTriggersGitConfigurationPushTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---

##### `ResetBranches` <a name="ResetBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetBranches"></a>

```csharp
private void ResetBranches()
```

##### `ResetFilePaths` <a name="ResetFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetFilePaths"></a>

```csharp
private void ResetFilePaths()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches">Branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths">FilePaths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput">BranchesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput">FilePathsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Branches`<sup>Required</sup> <a name="Branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference Branches { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `FilePaths`<sup>Required</sup> <a name="FilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference FilePaths { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `BranchesInput`<sup>Optional</sup> <a name="BranchesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPushBranches BranchesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

---

##### `FilePathsInput`<sup>Optional</sup> <a name="FilePathsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPushFilePaths FilePathsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPushTags TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPush InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>

---


### CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetExcludes` <a name="ResetExcludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetExcludes"></a>

```csharp
private void ResetExcludes()
```

##### `ResetIncludes` <a name="ResetIncludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetIncludes"></a>

```csharp
private void ResetIncludes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput">ExcludesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput">IncludesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes">Excludes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes">Includes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExcludesInput`<sup>Optional</sup> <a name="ExcludesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput"></a>

```csharp
public string[] ExcludesInput { get; }
```

- *Type:* string[]

---

##### `IncludesInput`<sup>Optional</sup> <a name="IncludesInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput"></a>

```csharp
public string[] IncludesInput { get; }
```

- *Type:* string[]

---

##### `Excludes`<sup>Required</sup> <a name="Excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes"></a>

```csharp
public string[] Excludes { get; }
```

- *Type:* string[]

---

##### `Includes`<sup>Required</sup> <a name="Includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes"></a>

```csharp
public string[] Includes { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfigurationPushTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---


### CodepipelinePipelineTriggersList <a name="CodepipelinePipelineTriggersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get"></a>

```csharp
private CodepipelinePipelineTriggersOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggers[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>[]

---


### CodepipelinePipelineTriggersOutputReference <a name="CodepipelinePipelineTriggersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineTriggersOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitConfiguration` <a name="PutGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration"></a>

```csharp
private void PutGitConfiguration(CodepipelinePipelineTriggersGitConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---

##### `ResetGitConfiguration` <a name="ResetGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetGitConfiguration"></a>

```csharp
private void ResetGitConfiguration()
```

##### `ResetProviderType` <a name="ResetProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetProviderType"></a>

```csharp
private void ResetProviderType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration">GitConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput">GitConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput">ProviderTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType">ProviderType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `GitConfiguration`<sup>Required</sup> <a name="GitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration"></a>

```csharp
public CodepipelinePipelineTriggersGitConfigurationOutputReference GitConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a>

---

##### `GitConfigurationInput`<sup>Optional</sup> <a name="GitConfigurationInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggersGitConfiguration GitConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---

##### `ProviderTypeInput`<sup>Optional</sup> <a name="ProviderTypeInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput"></a>

```csharp
public string ProviderTypeInput { get; }
```

- *Type:* string

---

##### `ProviderType`<sup>Required</sup> <a name="ProviderType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType"></a>

```csharp
public string ProviderType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineTriggers InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>

---


### CodepipelinePipelineVariablesList <a name="CodepipelinePipelineVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get"></a>

```csharp
private CodepipelinePipelineVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineVariables[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>[]

---


### CodepipelinePipelineVariablesOutputReference <a name="CodepipelinePipelineVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CodepipelinePipelineVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDefaultValue` <a name="ResetDefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDefaultValue"></a>

```csharp
private void ResetDefaultValue()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDescription"></a>

```csharp
private void ResetDescription()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetName"></a>

```csharp
private void ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput">DefaultValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue">DefaultValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DefaultValueInput`<sup>Optional</sup> <a name="DefaultValueInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput"></a>

```csharp
public string DefaultValueInput { get; }
```

- *Type:* string

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput"></a>

```csharp
public string DescriptionInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `DefaultValue`<sup>Required</sup> <a name="DefaultValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue"></a>

```csharp
public string DefaultValue { get; }
```

- *Type:* string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CodepipelinePipelineVariables InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>

---



