# `sagemakerEndpointConfig` Submodule <a name="`sagemakerEndpointConfig` Submodule" id="@cdktn/provider-awscc.sagemakerEndpointConfig"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SagemakerEndpointConfigA <a name="SagemakerEndpointConfigA" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config | awscc_sagemaker_endpoint_config}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigA(Construct Scope, string Id, SagemakerEndpointConfigAConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig">SagemakerEndpointConfigAConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig">SagemakerEndpointConfigAConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putAsyncInferenceConfig">PutAsyncInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putCrossRegionTrafficConfig">PutCrossRegionTrafficConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putDataCaptureConfig">PutDataCaptureConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putExplainerConfig">PutExplainerConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putMetricsConfig">PutMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putProductionVariants">PutProductionVariants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putShadowProductionVariants">PutShadowProductionVariants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putVpcConfig">PutVpcConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetAsyncInferenceConfig">ResetAsyncInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetCrossRegionTrafficConfig">ResetCrossRegionTrafficConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetDataCaptureConfig">ResetDataCaptureConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetEnableNetworkIsolation">ResetEnableNetworkIsolation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetEndpointConfigName">ResetEndpointConfigName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetExecutionRoleArn">ResetExecutionRoleArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetExplainerConfig">ResetExplainerConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetMetricsConfig">ResetMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetShadowProductionVariants">ResetShadowProductionVariants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetVpcConfig">ResetVpcConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAsyncInferenceConfig` <a name="PutAsyncInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putAsyncInferenceConfig"></a>

```csharp
private void PutAsyncInferenceConfig(SagemakerEndpointConfigAsyncInferenceConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putAsyncInferenceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a>

---

##### `PutCrossRegionTrafficConfig` <a name="PutCrossRegionTrafficConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putCrossRegionTrafficConfig"></a>

```csharp
private void PutCrossRegionTrafficConfig(SagemakerEndpointConfigCrossRegionTrafficConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putCrossRegionTrafficConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a>

---

##### `PutDataCaptureConfig` <a name="PutDataCaptureConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putDataCaptureConfig"></a>

```csharp
private void PutDataCaptureConfig(SagemakerEndpointConfigDataCaptureConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putDataCaptureConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a>

---

##### `PutExplainerConfig` <a name="PutExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putExplainerConfig"></a>

```csharp
private void PutExplainerConfig(SagemakerEndpointConfigExplainerConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putExplainerConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a>

---

##### `PutMetricsConfig` <a name="PutMetricsConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putMetricsConfig"></a>

```csharp
private void PutMetricsConfig(SagemakerEndpointConfigMetricsConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putMetricsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a>

---

##### `PutProductionVariants` <a name="PutProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putProductionVariants"></a>

```csharp
private void PutProductionVariants(IResolvable|SagemakerEndpointConfigProductionVariants[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putProductionVariants.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]

---

##### `PutShadowProductionVariants` <a name="PutShadowProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putShadowProductionVariants"></a>

```csharp
private void PutShadowProductionVariants(IResolvable|SagemakerEndpointConfigShadowProductionVariants[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putShadowProductionVariants.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putTags"></a>

```csharp
private void PutTags(IResolvable|SagemakerEndpointConfigTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]

---

##### `PutVpcConfig` <a name="PutVpcConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putVpcConfig"></a>

```csharp
private void PutVpcConfig(SagemakerEndpointConfigVpcConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.putVpcConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a>

---

##### `ResetAsyncInferenceConfig` <a name="ResetAsyncInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetAsyncInferenceConfig"></a>

```csharp
private void ResetAsyncInferenceConfig()
```

##### `ResetCrossRegionTrafficConfig` <a name="ResetCrossRegionTrafficConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetCrossRegionTrafficConfig"></a>

```csharp
private void ResetCrossRegionTrafficConfig()
```

##### `ResetDataCaptureConfig` <a name="ResetDataCaptureConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetDataCaptureConfig"></a>

```csharp
private void ResetDataCaptureConfig()
```

##### `ResetEnableNetworkIsolation` <a name="ResetEnableNetworkIsolation" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetEnableNetworkIsolation"></a>

```csharp
private void ResetEnableNetworkIsolation()
```

##### `ResetEndpointConfigName` <a name="ResetEndpointConfigName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetEndpointConfigName"></a>

```csharp
private void ResetEndpointConfigName()
```

##### `ResetExecutionRoleArn` <a name="ResetExecutionRoleArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetExecutionRoleArn"></a>

```csharp
private void ResetExecutionRoleArn()
```

##### `ResetExplainerConfig` <a name="ResetExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetExplainerConfig"></a>

```csharp
private void ResetExplainerConfig()
```

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetKmsKeyId"></a>

```csharp
private void ResetKmsKeyId()
```

##### `ResetMetricsConfig` <a name="ResetMetricsConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetMetricsConfig"></a>

```csharp
private void ResetMetricsConfig()
```

##### `ResetShadowProductionVariants` <a name="ResetShadowProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetShadowProductionVariants"></a>

```csharp
private void ResetShadowProductionVariants()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetVpcConfig` <a name="ResetVpcConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.resetVpcConfig"></a>

```csharp
private void ResetVpcConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SagemakerEndpointConfigA resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SagemakerEndpointConfigA.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SagemakerEndpointConfigA.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SagemakerEndpointConfigA.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SagemakerEndpointConfigA.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a SagemakerEndpointConfigA resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SagemakerEndpointConfigA to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SagemakerEndpointConfigA that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the SagemakerEndpointConfigA to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.asyncInferenceConfig">AsyncInferenceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.crossRegionTrafficConfig">CrossRegionTrafficConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference">SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dataCaptureConfig">DataCaptureConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference">SagemakerEndpointConfigDataCaptureConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigArn">EndpointConfigArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.explainerConfig">ExplainerConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference">SagemakerEndpointConfigExplainerConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.metricsConfig">MetricsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference">SagemakerEndpointConfigMetricsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.productionVariants">ProductionVariants</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList">SagemakerEndpointConfigProductionVariantsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.shadowProductionVariants">ShadowProductionVariants</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList">SagemakerEndpointConfigShadowProductionVariantsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList">SagemakerEndpointConfigTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.vpcConfig">VpcConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference">SagemakerEndpointConfigVpcConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.asyncInferenceConfigInput">AsyncInferenceConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.crossRegionTrafficConfigInput">CrossRegionTrafficConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dataCaptureConfigInput">DataCaptureConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.enableNetworkIsolationInput">EnableNetworkIsolationInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigNameInput">EndpointConfigNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.executionRoleArnInput">ExecutionRoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.explainerConfigInput">ExplainerConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.metricsConfigInput">MetricsConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.productionVariantsInput">ProductionVariantsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.shadowProductionVariantsInput">ShadowProductionVariantsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.vpcConfigInput">VpcConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.enableNetworkIsolation">EnableNetworkIsolation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigName">EndpointConfigName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.executionRoleArn">ExecutionRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `AsyncInferenceConfig`<sup>Required</sup> <a name="AsyncInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.asyncInferenceConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigOutputReference AsyncInferenceConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputReference</a>

---

##### `CrossRegionTrafficConfig`<sup>Required</sup> <a name="CrossRegionTrafficConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.crossRegionTrafficConfig"></a>

```csharp
public SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference CrossRegionTrafficConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference">SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference</a>

---

##### `DataCaptureConfig`<sup>Required</sup> <a name="DataCaptureConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dataCaptureConfig"></a>

```csharp
public SagemakerEndpointConfigDataCaptureConfigOutputReference DataCaptureConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference">SagemakerEndpointConfigDataCaptureConfigOutputReference</a>

---

##### `EndpointConfigArn`<sup>Required</sup> <a name="EndpointConfigArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigArn"></a>

```csharp
public string EndpointConfigArn { get; }
```

- *Type:* string

---

##### `ExplainerConfig`<sup>Required</sup> <a name="ExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.explainerConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigOutputReference ExplainerConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference">SagemakerEndpointConfigExplainerConfigOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `MetricsConfig`<sup>Required</sup> <a name="MetricsConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.metricsConfig"></a>

```csharp
public SagemakerEndpointConfigMetricsConfigOutputReference MetricsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference">SagemakerEndpointConfigMetricsConfigOutputReference</a>

---

##### `ProductionVariants`<sup>Required</sup> <a name="ProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.productionVariants"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsList ProductionVariants { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList">SagemakerEndpointConfigProductionVariantsList</a>

---

##### `ShadowProductionVariants`<sup>Required</sup> <a name="ShadowProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.shadowProductionVariants"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsList ShadowProductionVariants { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList">SagemakerEndpointConfigShadowProductionVariantsList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tags"></a>

```csharp
public SagemakerEndpointConfigTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList">SagemakerEndpointConfigTagsList</a>

---

##### `VpcConfig`<sup>Required</sup> <a name="VpcConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.vpcConfig"></a>

```csharp
public SagemakerEndpointConfigVpcConfigOutputReference VpcConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference">SagemakerEndpointConfigVpcConfigOutputReference</a>

---

##### `AsyncInferenceConfigInput`<sup>Optional</sup> <a name="AsyncInferenceConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.asyncInferenceConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfig AsyncInferenceConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a>

---

##### `CrossRegionTrafficConfigInput`<sup>Optional</sup> <a name="CrossRegionTrafficConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.crossRegionTrafficConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigCrossRegionTrafficConfig CrossRegionTrafficConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a>

---

##### `DataCaptureConfigInput`<sup>Optional</sup> <a name="DataCaptureConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.dataCaptureConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfig DataCaptureConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a>

---

##### `EnableNetworkIsolationInput`<sup>Optional</sup> <a name="EnableNetworkIsolationInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.enableNetworkIsolationInput"></a>

```csharp
public bool|IResolvable EnableNetworkIsolationInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EndpointConfigNameInput`<sup>Optional</sup> <a name="EndpointConfigNameInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigNameInput"></a>

```csharp
public string EndpointConfigNameInput { get; }
```

- *Type:* string

---

##### `ExecutionRoleArnInput`<sup>Optional</sup> <a name="ExecutionRoleArnInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.executionRoleArnInput"></a>

```csharp
public string ExecutionRoleArnInput { get; }
```

- *Type:* string

---

##### `ExplainerConfigInput`<sup>Optional</sup> <a name="ExplainerConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.explainerConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfig ExplainerConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a>

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.kmsKeyIdInput"></a>

```csharp
public string KmsKeyIdInput { get; }
```

- *Type:* string

---

##### `MetricsConfigInput`<sup>Optional</sup> <a name="MetricsConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.metricsConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigMetricsConfig MetricsConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a>

---

##### `ProductionVariantsInput`<sup>Optional</sup> <a name="ProductionVariantsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.productionVariantsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariants[] ProductionVariantsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]

---

##### `ShadowProductionVariantsInput`<sup>Optional</sup> <a name="ShadowProductionVariantsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.shadowProductionVariantsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariants[] ShadowProductionVariantsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tagsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]

---

##### `VpcConfigInput`<sup>Optional</sup> <a name="VpcConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.vpcConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigVpcConfig VpcConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a>

---

##### `EnableNetworkIsolation`<sup>Required</sup> <a name="EnableNetworkIsolation" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.enableNetworkIsolation"></a>

```csharp
public bool|IResolvable EnableNetworkIsolation { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EndpointConfigName`<sup>Required</sup> <a name="EndpointConfigName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.endpointConfigName"></a>

```csharp
public string EndpointConfigName { get; }
```

- *Type:* string

---

##### `ExecutionRoleArn`<sup>Required</sup> <a name="ExecutionRoleArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.executionRoleArn"></a>

```csharp
public string ExecutionRoleArn { get; }
```

- *Type:* string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigA.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SagemakerEndpointConfigAConfig <a name="SagemakerEndpointConfigAConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IResolvable|SagemakerEndpointConfigProductionVariants[] ProductionVariants,
    SagemakerEndpointConfigAsyncInferenceConfig AsyncInferenceConfig = null,
    SagemakerEndpointConfigCrossRegionTrafficConfig CrossRegionTrafficConfig = null,
    SagemakerEndpointConfigDataCaptureConfig DataCaptureConfig = null,
    bool|IResolvable EnableNetworkIsolation = null,
    string EndpointConfigName = null,
    string ExecutionRoleArn = null,
    SagemakerEndpointConfigExplainerConfig ExplainerConfig = null,
    string KmsKeyId = null,
    SagemakerEndpointConfigMetricsConfig MetricsConfig = null,
    IResolvable|SagemakerEndpointConfigShadowProductionVariants[] ShadowProductionVariants = null,
    IResolvable|SagemakerEndpointConfigTags[] Tags = null,
    SagemakerEndpointConfigVpcConfig VpcConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.productionVariants">ProductionVariants</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]</code> | A list of ProductionVariant objects, one for each model that you want to host at this endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.asyncInferenceConfig">AsyncInferenceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a></code> | Specifies configuration for how an endpoint performs asynchronous inference. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.crossRegionTrafficConfig">CrossRegionTrafficConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a></code> | Limits the requests per second that the endpoint accepts from other AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.dataCaptureConfig">DataCaptureConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a></code> | Specifies how to capture endpoint data for model monitor. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.enableNetworkIsolation">EnableNetworkIsolation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Sets whether all model containers deployed to the endpoint are isolated. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.endpointConfigName">EndpointConfigName</a></code> | <code>string</code> | The name of the endpoint configuration. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.executionRoleArn">ExecutionRoleArn</a></code> | <code>string</code> | The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform actions on your behalf. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.explainerConfig">ExplainerConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a></code> | A parameter to activate explainers. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | The Amazon Resource Name (ARN) of an AWS Key Management Service key that Amazon SageMaker uses to encrypt data on the storage volume attached to the ML compute instance that hosts the endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.metricsConfig">MetricsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a></code> | Specifies the metrics that the endpoint publishes to Amazon CloudWatch, the frequency of publication, and whether to enable enhanced or detailed observability metrics. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.shadowProductionVariants">ShadowProductionVariants</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]</code> | Array of ProductionVariant objects. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]</code> | A list of key-value pairs to apply to this resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.vpcConfig">VpcConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a></code> | Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `ProductionVariants`<sup>Required</sup> <a name="ProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.productionVariants"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariants[] ProductionVariants { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]

A list of ProductionVariant objects, one for each model that you want to host at this endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#production_variants | SagemakerEndpointConfigA#production_variants}

---

##### `AsyncInferenceConfig`<sup>Optional</sup> <a name="AsyncInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.asyncInferenceConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfig AsyncInferenceConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a>

Specifies configuration for how an endpoint performs asynchronous inference.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#async_inference_config | SagemakerEndpointConfigA#async_inference_config}

---

##### `CrossRegionTrafficConfig`<sup>Optional</sup> <a name="CrossRegionTrafficConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.crossRegionTrafficConfig"></a>

```csharp
public SagemakerEndpointConfigCrossRegionTrafficConfig CrossRegionTrafficConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a>

Limits the requests per second that the endpoint accepts from other AWS Regions.

The limit is MaxCrossRegionPercentPerEndpoint percent of MaxInvocationsPerSecondPerInstance multiplied by the number of InService instances, shared by all production variants and inference components of the endpoint. Requests from the endpoint's own Region are not counted. Not supported with serverless variants or AsyncInferenceConfig. If you don't specify it, requests from other Regions are not limited.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#cross_region_traffic_config | SagemakerEndpointConfigA#cross_region_traffic_config}

---

##### `DataCaptureConfig`<sup>Optional</sup> <a name="DataCaptureConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.dataCaptureConfig"></a>

```csharp
public SagemakerEndpointConfigDataCaptureConfig DataCaptureConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a>

Specifies how to capture endpoint data for model monitor.

The data capture configuration applies to all production variants hosted at the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#data_capture_config | SagemakerEndpointConfigA#data_capture_config}

---

##### `EnableNetworkIsolation`<sup>Optional</sup> <a name="EnableNetworkIsolation" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.enableNetworkIsolation"></a>

```csharp
public bool|IResolvable EnableNetworkIsolation { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Sets whether all model containers deployed to the endpoint are isolated.

If they are, no inbound or outbound network calls can be made to or from the model containers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_network_isolation | SagemakerEndpointConfigA#enable_network_isolation}

---

##### `EndpointConfigName`<sup>Optional</sup> <a name="EndpointConfigName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.endpointConfigName"></a>

```csharp
public string EndpointConfigName { get; set; }
```

- *Type:* string

The name of the endpoint configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#endpoint_config_name | SagemakerEndpointConfigA#endpoint_config_name}

---

##### `ExecutionRoleArn`<sup>Optional</sup> <a name="ExecutionRoleArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.executionRoleArn"></a>

```csharp
public string ExecutionRoleArn { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform actions on your behalf.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#execution_role_arn | SagemakerEndpointConfigA#execution_role_arn}

---

##### `ExplainerConfig`<sup>Optional</sup> <a name="ExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.explainerConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfig ExplainerConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a>

A parameter to activate explainers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#explainer_config | SagemakerEndpointConfigA#explainer_config}

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) of an AWS Key Management Service key that Amazon SageMaker uses to encrypt data on the storage volume attached to the ML compute instance that hosts the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#kms_key_id | SagemakerEndpointConfigA#kms_key_id}

---

##### `MetricsConfig`<sup>Optional</sup> <a name="MetricsConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.metricsConfig"></a>

```csharp
public SagemakerEndpointConfigMetricsConfig MetricsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a>

Specifies the metrics that the endpoint publishes to Amazon CloudWatch, the frequency of publication, and whether to enable enhanced or detailed observability metrics.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#metrics_config | SagemakerEndpointConfigA#metrics_config}

---

##### `ShadowProductionVariants`<sup>Optional</sup> <a name="ShadowProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.shadowProductionVariants"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariants[] ShadowProductionVariants { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]

Array of ProductionVariant objects.

There is one for each model that you want to host at this endpoint in shadow mode with production traffic replicated from the model specified on ProductionVariants. If you use this field, you can only specify one variant for ProductionVariants and one variant for ShadowProductionVariants.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#shadow_production_variants | SagemakerEndpointConfigA#shadow_production_variants}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.tags"></a>

```csharp
public IResolvable|SagemakerEndpointConfigTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]

A list of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#tags | SagemakerEndpointConfigA#tags}

---

##### `VpcConfig`<sup>Optional</sup> <a name="VpcConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAConfig.property.vpcConfig"></a>

```csharp
public SagemakerEndpointConfigVpcConfig VpcConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a>

Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to.

You can control access to and from your resources by configuring a VPC.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#vpc_config | SagemakerEndpointConfigA#vpc_config}

---

### SagemakerEndpointConfigAsyncInferenceConfig <a name="SagemakerEndpointConfigAsyncInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfig {
    SagemakerEndpointConfigAsyncInferenceConfigClientConfig ClientConfig = null,
    SagemakerEndpointConfigAsyncInferenceConfigOutputConfig OutputConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig.property.clientConfig">ClientConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a></code> | Configures the behavior of the client used by SageMaker to interact with the model container during asynchronous inference. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig.property.outputConfig">OutputConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a></code> | Specifies the configuration for asynchronous inference invocation outputs. |

---

##### `ClientConfig`<sup>Optional</sup> <a name="ClientConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig.property.clientConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigClientConfig ClientConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a>

Configures the behavior of the client used by SageMaker to interact with the model container during asynchronous inference.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#client_config | SagemakerEndpointConfigA#client_config}

---

##### `OutputConfig`<sup>Optional</sup> <a name="OutputConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig.property.outputConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigOutputConfig OutputConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a>

Specifies the configuration for asynchronous inference invocation outputs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#output_config | SagemakerEndpointConfigA#output_config}

---

### SagemakerEndpointConfigAsyncInferenceConfigClientConfig <a name="SagemakerEndpointConfigAsyncInferenceConfigClientConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigClientConfig {
    double MaxConcurrentInvocationsPerInstance = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig.property.maxConcurrentInvocationsPerInstance">MaxConcurrentInvocationsPerInstance</a></code> | <code>double</code> | The maximum number of concurrent requests sent by the SageMaker client to the model container. |

---

##### `MaxConcurrentInvocationsPerInstance`<sup>Optional</sup> <a name="MaxConcurrentInvocationsPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig.property.maxConcurrentInvocationsPerInstance"></a>

```csharp
public double MaxConcurrentInvocationsPerInstance { get; set; }
```

- *Type:* double

The maximum number of concurrent requests sent by the SageMaker client to the model container.

If no value is provided, SageMaker will choose an optimal value for you.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_concurrent_invocations_per_instance | SagemakerEndpointConfigA#max_concurrent_invocations_per_instance}

---

### SagemakerEndpointConfigAsyncInferenceConfigOutputConfig <a name="SagemakerEndpointConfigAsyncInferenceConfigOutputConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigOutputConfig {
    string KmsKeyId = null,
    SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig NotificationConfig = null,
    string S3FailurePath = null,
    string S3OutputPath = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the asynchronous inference output in Amazon S3. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.notificationConfig">NotificationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a></code> | Specifies the configuration for notifications of inference results for asynchronous inference. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.s3FailurePath">S3FailurePath</a></code> | <code>string</code> | The Amazon S3 location to upload failure inference responses to. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.s3OutputPath">S3OutputPath</a></code> | <code>string</code> | The Amazon S3 location to upload inference responses to. |

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; set; }
```

- *Type:* string

The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the asynchronous inference output in Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#kms_key_id | SagemakerEndpointConfigA#kms_key_id}

---

##### `NotificationConfig`<sup>Optional</sup> <a name="NotificationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.notificationConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig NotificationConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a>

Specifies the configuration for notifications of inference results for asynchronous inference.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#notification_config | SagemakerEndpointConfigA#notification_config}

---

##### `S3FailurePath`<sup>Optional</sup> <a name="S3FailurePath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.s3FailurePath"></a>

```csharp
public string S3FailurePath { get; set; }
```

- *Type:* string

The Amazon S3 location to upload failure inference responses to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#s3_failure_path | SagemakerEndpointConfigA#s3_failure_path}

---

##### `S3OutputPath`<sup>Optional</sup> <a name="S3OutputPath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig.property.s3OutputPath"></a>

```csharp
public string S3OutputPath { get; set; }
```

- *Type:* string

The Amazon S3 location to upload inference responses to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#s3_output_path | SagemakerEndpointConfigA#s3_output_path}

---

### SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig <a name="SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig {
    string ErrorTopic = null,
    string[] IncludeInferenceResponseIn = null,
    string SuccessTopic = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.errorTopic">ErrorTopic</a></code> | <code>string</code> | Amazon SNS topic to post a notification to when an inference fails. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.includeInferenceResponseIn">IncludeInferenceResponseIn</a></code> | <code>string[]</code> | The Amazon SNS topics where you want the inference response to be included. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.successTopic">SuccessTopic</a></code> | <code>string</code> | Amazon SNS topic to post a notification to when an inference completes successfully. |

---

##### `ErrorTopic`<sup>Optional</sup> <a name="ErrorTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.errorTopic"></a>

```csharp
public string ErrorTopic { get; set; }
```

- *Type:* string

Amazon SNS topic to post a notification to when an inference fails.

If no topic is provided, no notification is sent on failure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#error_topic | SagemakerEndpointConfigA#error_topic}

---

##### `IncludeInferenceResponseIn`<sup>Optional</sup> <a name="IncludeInferenceResponseIn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.includeInferenceResponseIn"></a>

```csharp
public string[] IncludeInferenceResponseIn { get; set; }
```

- *Type:* string[]

The Amazon SNS topics where you want the inference response to be included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#include_inference_response_in | SagemakerEndpointConfigA#include_inference_response_in}

---

##### `SuccessTopic`<sup>Optional</sup> <a name="SuccessTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig.property.successTopic"></a>

```csharp
public string SuccessTopic { get; set; }
```

- *Type:* string

Amazon SNS topic to post a notification to when an inference completes successfully.

If no topic is provided, no notification is sent on success.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#success_topic | SagemakerEndpointConfigA#success_topic}

---

### SagemakerEndpointConfigCrossRegionTrafficConfig <a name="SagemakerEndpointConfigCrossRegionTrafficConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigCrossRegionTrafficConfig {
    double MaxCrossRegionPercentPerEndpoint = null,
    double MaxInvocationsPerSecondPerInstance = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig.property.maxCrossRegionPercentPerEndpoint">MaxCrossRegionPercentPerEndpoint</a></code> | <code>double</code> | The percentage of the endpoint's capacity (MaxInvocationsPerSecondPerInstance multiplied by the number of InService instances) that requests from other Regions can use. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig.property.maxInvocationsPerSecondPerInstance">MaxInvocationsPerSecondPerInstance</a></code> | <code>double</code> | The number of invocations per second that one InService instance can serve, used to size the limit on requests from other Regions. |

---

##### `MaxCrossRegionPercentPerEndpoint`<sup>Optional</sup> <a name="MaxCrossRegionPercentPerEndpoint" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig.property.maxCrossRegionPercentPerEndpoint"></a>

```csharp
public double MaxCrossRegionPercentPerEndpoint { get; set; }
```

- *Type:* double

The percentage of the endpoint's capacity (MaxInvocationsPerSecondPerInstance multiplied by the number of InService instances) that requests from other Regions can use.

Valid values are 1 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_cross_region_percent_per_endpoint | SagemakerEndpointConfigA#max_cross_region_percent_per_endpoint}

---

##### `MaxInvocationsPerSecondPerInstance`<sup>Optional</sup> <a name="MaxInvocationsPerSecondPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig.property.maxInvocationsPerSecondPerInstance"></a>

```csharp
public double MaxInvocationsPerSecondPerInstance { get; set; }
```

- *Type:* double

The number of invocations per second that one InService instance can serve, used to size the limit on requests from other Regions.

One value applies to every production variant, whatever its instance type. Valid values are 1 to 10000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_invocations_per_second_per_instance | SagemakerEndpointConfigA#max_invocations_per_second_per_instance}

---

### SagemakerEndpointConfigDataCaptureConfig <a name="SagemakerEndpointConfigDataCaptureConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfig {
    SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader CaptureContentTypeHeader = null,
    IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions[] CaptureOptions = null,
    string DestinationS3Uri = null,
    bool|IResolvable EnableCapture = null,
    double InitialSamplingPercentage = null,
    string KmsKeyId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.captureContentTypeHeader">CaptureContentTypeHeader</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a></code> | A list of the JSON and CSV content type that the endpoint captures. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.captureOptions">CaptureOptions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]</code> | Specifies whether the endpoint captures input data to your model, output data from your model, or both. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.destinationS3Uri">DestinationS3Uri</a></code> | <code>string</code> | The S3 bucket where model monitor stores captured data. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.enableCapture">EnableCapture</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Set to True to enable data capture. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.initialSamplingPercentage">InitialSamplingPercentage</a></code> | <code>double</code> | The percentage of data to capture. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the captured data at rest using Amazon S3 server-side encryption. |

---

##### `CaptureContentTypeHeader`<sup>Optional</sup> <a name="CaptureContentTypeHeader" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.captureContentTypeHeader"></a>

```csharp
public SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader CaptureContentTypeHeader { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a>

A list of the JSON and CSV content type that the endpoint captures.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capture_content_type_header | SagemakerEndpointConfigA#capture_content_type_header}

---

##### `CaptureOptions`<sup>Optional</sup> <a name="CaptureOptions" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.captureOptions"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions[] CaptureOptions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]

Specifies whether the endpoint captures input data to your model, output data from your model, or both.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capture_options | SagemakerEndpointConfigA#capture_options}

---

##### `DestinationS3Uri`<sup>Optional</sup> <a name="DestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.destinationS3Uri"></a>

```csharp
public string DestinationS3Uri { get; set; }
```

- *Type:* string

The S3 bucket where model monitor stores captured data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#destination_s3_uri | SagemakerEndpointConfigA#destination_s3_uri}

---

##### `EnableCapture`<sup>Optional</sup> <a name="EnableCapture" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.enableCapture"></a>

```csharp
public bool|IResolvable EnableCapture { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Set to True to enable data capture.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_capture | SagemakerEndpointConfigA#enable_capture}

---

##### `InitialSamplingPercentage`<sup>Optional</sup> <a name="InitialSamplingPercentage" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.initialSamplingPercentage"></a>

```csharp
public double InitialSamplingPercentage { get; set; }
```

- *Type:* double

The percentage of data to capture.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#initial_sampling_percentage | SagemakerEndpointConfigA#initial_sampling_percentage}

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; set; }
```

- *Type:* string

The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the captured data at rest using Amazon S3 server-side encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#kms_key_id | SagemakerEndpointConfigA#kms_key_id}

---

### SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader <a name="SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader {
    string[] CsvContentTypes = null,
    string[] JsonContentTypes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader.property.csvContentTypes">CsvContentTypes</a></code> | <code>string[]</code> | A list of the CSV content types of the data that the endpoint captures. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader.property.jsonContentTypes">JsonContentTypes</a></code> | <code>string[]</code> | A list of the JSON content types of the data that the endpoint captures. |

---

##### `CsvContentTypes`<sup>Optional</sup> <a name="CsvContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader.property.csvContentTypes"></a>

```csharp
public string[] CsvContentTypes { get; set; }
```

- *Type:* string[]

A list of the CSV content types of the data that the endpoint captures.

For the endpoint to capture the data, you must also specify the content type when you invoke the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#csv_content_types | SagemakerEndpointConfigA#csv_content_types}

---

##### `JsonContentTypes`<sup>Optional</sup> <a name="JsonContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader.property.jsonContentTypes"></a>

```csharp
public string[] JsonContentTypes { get; set; }
```

- *Type:* string[]

A list of the JSON content types of the data that the endpoint captures.

For the endpoint to capture the data, you must also specify the content type when you invoke the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#json_content_types | SagemakerEndpointConfigA#json_content_types}

---

### SagemakerEndpointConfigDataCaptureConfigCaptureOptions <a name="SagemakerEndpointConfigDataCaptureConfigCaptureOptions" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigCaptureOptions {
    string CaptureMode = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions.property.captureMode">CaptureMode</a></code> | <code>string</code> | Specifies whether the endpoint captures input data or output data. |

---

##### `CaptureMode`<sup>Optional</sup> <a name="CaptureMode" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions.property.captureMode"></a>

```csharp
public string CaptureMode { get; set; }
```

- *Type:* string

Specifies whether the endpoint captures input data or output data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capture_mode | SagemakerEndpointConfigA#capture_mode}

---

### SagemakerEndpointConfigExplainerConfig <a name="SagemakerEndpointConfigExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfig {
    SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig ClarifyExplainerConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig.property.clarifyExplainerConfig">ClarifyExplainerConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a></code> | A member of ExplainerConfig that contains configuration parameters for the SageMaker Clarify explainer. |

---

##### `ClarifyExplainerConfig`<sup>Optional</sup> <a name="ClarifyExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig.property.clarifyExplainerConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig ClarifyExplainerConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a>

A member of ExplainerConfig that contains configuration parameters for the SageMaker Clarify explainer.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#clarify_explainer_config | SagemakerEndpointConfigA#clarify_explainer_config}

---

### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig {
    string EnableExplanations = null,
    SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig InferenceConfig = null,
    SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig ShapConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.enableExplanations">EnableExplanations</a></code> | <code>string</code> | A JMESPath boolean expression used to filter which records to explain. Explanations are activated by default. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.inferenceConfig">InferenceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a></code> | The inference configuration parameter for the model container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.shapConfig">ShapConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a></code> | The configuration for SHAP analysis. |

---

##### `EnableExplanations`<sup>Optional</sup> <a name="EnableExplanations" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.enableExplanations"></a>

```csharp
public string EnableExplanations { get; set; }
```

- *Type:* string

A JMESPath boolean expression used to filter which records to explain. Explanations are activated by default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_explanations | SagemakerEndpointConfigA#enable_explanations}

---

##### `InferenceConfig`<sup>Optional</sup> <a name="InferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.inferenceConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig InferenceConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a>

The inference configuration parameter for the model container.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#inference_config | SagemakerEndpointConfigA#inference_config}

---

##### `ShapConfig`<sup>Optional</sup> <a name="ShapConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig.property.shapConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig ShapConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a>

The configuration for SHAP analysis.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#shap_config | SagemakerEndpointConfigA#shap_config}

---

### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig {
    string ContentTemplate = null,
    string[] FeatureHeaders = null,
    string FeaturesAttribute = null,
    string[] FeatureTypes = null,
    string LabelAttribute = null,
    string[] LabelHeaders = null,
    double LabelIndex = null,
    double MaxPayloadInMb = null,
    double MaxRecordCount = null,
    string ProbabilityAttribute = null,
    double ProbabilityIndex = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.contentTemplate">ContentTemplate</a></code> | <code>string</code> | A template string used to format a JSON record into an acceptable model container input. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featureHeaders">FeatureHeaders</a></code> | <code>string[]</code> | The names of the features. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featuresAttribute">FeaturesAttribute</a></code> | <code>string</code> | Provides the JMESPath expression to extract the features from a model container input in JSON Lines format. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featureTypes">FeatureTypes</a></code> | <code>string[]</code> | A list of data types of the features (optional). |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelAttribute">LabelAttribute</a></code> | <code>string</code> | A JMESPath expression used to locate the list of label headers in the model container output. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelHeaders">LabelHeaders</a></code> | <code>string[]</code> | For multiclass classification problems, the label headers are the names of the classes. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelIndex">LabelIndex</a></code> | <code>double</code> | A zero-based index used to extract a label header or list of label headers from model container output in CSV format. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.maxPayloadInMb">MaxPayloadInMb</a></code> | <code>double</code> | The maximum payload size (MB) allowed of a request from the explainer to the model container. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.maxRecordCount">MaxRecordCount</a></code> | <code>double</code> | The maximum number of records in a request that the model container can process when querying the model container for the predictions of a synthetic dataset. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.probabilityAttribute">ProbabilityAttribute</a></code> | <code>string</code> | A JMESPath expression used to extract the probability (or score) from the model container output if the model container is in JSON Lines format. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.probabilityIndex">ProbabilityIndex</a></code> | <code>double</code> | A zero-based index used to extract a probability value (score) or list from model container output in CSV format. |

---

##### `ContentTemplate`<sup>Optional</sup> <a name="ContentTemplate" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.contentTemplate"></a>

```csharp
public string ContentTemplate { get; set; }
```

- *Type:* string

A template string used to format a JSON record into an acceptable model container input.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#content_template | SagemakerEndpointConfigA#content_template}

---

##### `FeatureHeaders`<sup>Optional</sup> <a name="FeatureHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featureHeaders"></a>

```csharp
public string[] FeatureHeaders { get; set; }
```

- *Type:* string[]

The names of the features.

If provided, these are included in the endpoint response payload to help readability of the InvokeEndpoint output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#feature_headers | SagemakerEndpointConfigA#feature_headers}

---

##### `FeaturesAttribute`<sup>Optional</sup> <a name="FeaturesAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featuresAttribute"></a>

```csharp
public string FeaturesAttribute { get; set; }
```

- *Type:* string

Provides the JMESPath expression to extract the features from a model container input in JSON Lines format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#features_attribute | SagemakerEndpointConfigA#features_attribute}

---

##### `FeatureTypes`<sup>Optional</sup> <a name="FeatureTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.featureTypes"></a>

```csharp
public string[] FeatureTypes { get; set; }
```

- *Type:* string[]

A list of data types of the features (optional).

Applicable only to NLP explainability. If provided, FeatureTypes must have at least one 'text' string (for example, ['text']). If FeatureTypes is not provided, the explainer infers the feature types based on the baseline data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#feature_types | SagemakerEndpointConfigA#feature_types}

---

##### `LabelAttribute`<sup>Optional</sup> <a name="LabelAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelAttribute"></a>

```csharp
public string LabelAttribute { get; set; }
```

- *Type:* string

A JMESPath expression used to locate the list of label headers in the model container output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#label_attribute | SagemakerEndpointConfigA#label_attribute}

---

##### `LabelHeaders`<sup>Optional</sup> <a name="LabelHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelHeaders"></a>

```csharp
public string[] LabelHeaders { get; set; }
```

- *Type:* string[]

For multiclass classification problems, the label headers are the names of the classes.

Otherwise, the label header is the name of the predicted label.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#label_headers | SagemakerEndpointConfigA#label_headers}

---

##### `LabelIndex`<sup>Optional</sup> <a name="LabelIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.labelIndex"></a>

```csharp
public double LabelIndex { get; set; }
```

- *Type:* double

A zero-based index used to extract a label header or list of label headers from model container output in CSV format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#label_index | SagemakerEndpointConfigA#label_index}

---

##### `MaxPayloadInMb`<sup>Optional</sup> <a name="MaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.maxPayloadInMb"></a>

```csharp
public double MaxPayloadInMb { get; set; }
```

- *Type:* double

The maximum payload size (MB) allowed of a request from the explainer to the model container.

Defaults to 6 MB.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_payload_in_mb | SagemakerEndpointConfigA#max_payload_in_mb}

---

##### `MaxRecordCount`<sup>Optional</sup> <a name="MaxRecordCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.maxRecordCount"></a>

```csharp
public double MaxRecordCount { get; set; }
```

- *Type:* double

The maximum number of records in a request that the model container can process when querying the model container for the predictions of a synthetic dataset.

A record is a unit of input data that inference can be made on, for example, a single line in CSV data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_record_count | SagemakerEndpointConfigA#max_record_count}

---

##### `ProbabilityAttribute`<sup>Optional</sup> <a name="ProbabilityAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.probabilityAttribute"></a>

```csharp
public string ProbabilityAttribute { get; set; }
```

- *Type:* string

A JMESPath expression used to extract the probability (or score) from the model container output if the model container is in JSON Lines format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#probability_attribute | SagemakerEndpointConfigA#probability_attribute}

---

##### `ProbabilityIndex`<sup>Optional</sup> <a name="ProbabilityIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig.property.probabilityIndex"></a>

```csharp
public double ProbabilityIndex { get; set; }
```

- *Type:* double

A zero-based index used to extract a probability value (score) or list from model container output in CSV format.

If this value is not provided, the entire model container output will be treated as a probability value (score) or list.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#probability_index | SagemakerEndpointConfigA#probability_index}

---

### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig {
    double NumberOfSamples = null,
    double Seed = null,
    SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig ShapBaselineConfig = null,
    SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig TextConfig = null,
    bool|IResolvable UseLogit = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.numberOfSamples">NumberOfSamples</a></code> | <code>double</code> | The number of samples to be used for analysis by the Kernal SHAP algorithm. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.seed">Seed</a></code> | <code>double</code> | The starting value used to initialize the random number generator in the explainer. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.shapBaselineConfig">ShapBaselineConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a></code> | The configuration for the SHAP baseline of the Kernal SHAP algorithm. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.textConfig">TextConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a></code> | A parameter that indicates if text features are treated as text and explanations are provided for individual units of text. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.useLogit">UseLogit</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | A Boolean toggle to indicate if you want to use the logit function (true) or log-odds units (false) for model predictions. |

---

##### `NumberOfSamples`<sup>Optional</sup> <a name="NumberOfSamples" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.numberOfSamples"></a>

```csharp
public double NumberOfSamples { get; set; }
```

- *Type:* double

The number of samples to be used for analysis by the Kernal SHAP algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#number_of_samples | SagemakerEndpointConfigA#number_of_samples}

---

##### `Seed`<sup>Optional</sup> <a name="Seed" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.seed"></a>

```csharp
public double Seed { get; set; }
```

- *Type:* double

The starting value used to initialize the random number generator in the explainer.

Provide a value for this parameter to obtain a deterministic SHAP result.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#seed | SagemakerEndpointConfigA#seed}

---

##### `ShapBaselineConfig`<sup>Optional</sup> <a name="ShapBaselineConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.shapBaselineConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig ShapBaselineConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a>

The configuration for the SHAP baseline of the Kernal SHAP algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#shap_baseline_config | SagemakerEndpointConfigA#shap_baseline_config}

---

##### `TextConfig`<sup>Optional</sup> <a name="TextConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.textConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig TextConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a>

A parameter that indicates if text features are treated as text and explanations are provided for individual units of text.

Required for natural language processing (NLP) explainability only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#text_config | SagemakerEndpointConfigA#text_config}

---

##### `UseLogit`<sup>Optional</sup> <a name="UseLogit" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig.property.useLogit"></a>

```csharp
public bool|IResolvable UseLogit { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

A Boolean toggle to indicate if you want to use the logit function (true) or log-odds units (false) for model predictions.

Defaults to false.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#use_logit | SagemakerEndpointConfigA#use_logit}

---

### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig {
    string MimeType = null,
    string ShapBaseline = null,
    string ShapBaselineUri = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.mimeType">MimeType</a></code> | <code>string</code> | The MIME type of the baseline data. Choose from 'text/csv' or 'application/jsonlines'. Defaults to 'text/csv'. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.shapBaseline">ShapBaseline</a></code> | <code>string</code> | The inline SHAP baseline data in string format. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.shapBaselineUri">ShapBaselineUri</a></code> | <code>string</code> | The uniform resource identifier (URI) of the S3 bucket where the SHAP baseline file is stored. |

---

##### `MimeType`<sup>Optional</sup> <a name="MimeType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.mimeType"></a>

```csharp
public string MimeType { get; set; }
```

- *Type:* string

The MIME type of the baseline data. Choose from 'text/csv' or 'application/jsonlines'. Defaults to 'text/csv'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#mime_type | SagemakerEndpointConfigA#mime_type}

---

##### `ShapBaseline`<sup>Optional</sup> <a name="ShapBaseline" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.shapBaseline"></a>

```csharp
public string ShapBaseline { get; set; }
```

- *Type:* string

The inline SHAP baseline data in string format.

ShapBaseline can have one or multiple records to be used as the baseline dataset. The format of the SHAP baseline file should be the same format as the training dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#shap_baseline | SagemakerEndpointConfigA#shap_baseline}

---

##### `ShapBaselineUri`<sup>Optional</sup> <a name="ShapBaselineUri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig.property.shapBaselineUri"></a>

```csharp
public string ShapBaselineUri { get; set; }
```

- *Type:* string

The uniform resource identifier (URI) of the S3 bucket where the SHAP baseline file is stored.

The format of the SHAP baseline file should be the same format as the format of the training dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#shap_baseline_uri | SagemakerEndpointConfigA#shap_baseline_uri}

---

### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig {
    string Granularity = null,
    string Language = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig.property.granularity">Granularity</a></code> | <code>string</code> | The unit of granularity for the analysis of text features. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig.property.language">Language</a></code> | <code>string</code> | Specifies the language of the text features in ISO 639-1 or ISO 639-3 code of a supported language. |

---

##### `Granularity`<sup>Optional</sup> <a name="Granularity" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig.property.granularity"></a>

```csharp
public string Granularity { get; set; }
```

- *Type:* string

The unit of granularity for the analysis of text features.

For example, if the unit is 'token', then each token (like a word in English) of the text is treated as a feature. SHAP values are computed for each unit/feature.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#granularity | SagemakerEndpointConfigA#granularity}

---

##### `Language`<sup>Optional</sup> <a name="Language" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig.property.language"></a>

```csharp
public string Language { get; set; }
```

- *Type:* string

Specifies the language of the text features in ISO 639-1 or ISO 639-3 code of a supported language.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#language | SagemakerEndpointConfigA#language}

---

### SagemakerEndpointConfigMetricsConfig <a name="SagemakerEndpointConfigMetricsConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigMetricsConfig {
    bool|IResolvable EnableDetailedObservability = null,
    bool|IResolvable EnableEnhancedMetrics = null,
    double MetricPublishFrequencyInSeconds = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.enableDetailedObservability">EnableDetailedObservability</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Specifies whether to enable detailed observability for the endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.enableEnhancedMetrics">EnableEnhancedMetrics</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Specifies whether to enable enhanced metrics for the endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.metricPublishFrequencyInSeconds">MetricPublishFrequencyInSeconds</a></code> | <code>double</code> | The interval, in seconds, at which the endpoint publishes metrics to Amazon CloudWatch. |

---

##### `EnableDetailedObservability`<sup>Optional</sup> <a name="EnableDetailedObservability" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.enableDetailedObservability"></a>

```csharp
public bool|IResolvable EnableDetailedObservability { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Specifies whether to enable detailed observability for the endpoint.

When set to true, the endpoint publishes container-level inference metrics, per-GPU metrics, per-instance host metrics, and inference component placement metrics.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_detailed_observability | SagemakerEndpointConfigA#enable_detailed_observability}

---

##### `EnableEnhancedMetrics`<sup>Optional</sup> <a name="EnableEnhancedMetrics" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.enableEnhancedMetrics"></a>

```csharp
public bool|IResolvable EnableEnhancedMetrics { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Specifies whether to enable enhanced metrics for the endpoint.

Enhanced metrics provide utilization and invocation data at instance and container granularity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_enhanced_metrics | SagemakerEndpointConfigA#enable_enhanced_metrics}

---

##### `MetricPublishFrequencyInSeconds`<sup>Optional</sup> <a name="MetricPublishFrequencyInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig.property.metricPublishFrequencyInSeconds"></a>

```csharp
public double MetricPublishFrequencyInSeconds { get; set; }
```

- *Type:* double

The interval, in seconds, at which the endpoint publishes metrics to Amazon CloudWatch.

Valid values are 10, 30, 60, 120, 180, 240, and 300. The default is 60.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#metric_publish_frequency_in_seconds | SagemakerEndpointConfigA#metric_publish_frequency_in_seconds}

---

### SagemakerEndpointConfigProductionVariants <a name="SagemakerEndpointConfigProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariants {
    string VariantName,
    SagemakerEndpointConfigProductionVariantsCapacityReservationConfig CapacityReservationConfig = null,
    double ContainerStartupHealthCheckTimeoutInSeconds = null,
    SagemakerEndpointConfigProductionVariantsCoreDumpConfig CoreDumpConfig = null,
    bool|IResolvable EnableSsmAccess = null,
    string InferenceAmiVersion = null,
    double InitialInstanceCount = null,
    double InitialVariantWeight = null,
    IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools[] InstancePools = null,
    string InstanceType = null,
    SagemakerEndpointConfigProductionVariantsManagedInstanceScaling ManagedInstanceScaling = null,
    double ModelDataDownloadTimeoutInSeconds = null,
    string ModelName = null,
    SagemakerEndpointConfigProductionVariantsRoutingConfig RoutingConfig = null,
    SagemakerEndpointConfigProductionVariantsServerlessConfig ServerlessConfig = null,
    double VariantInstanceProvisionTimeoutInSeconds = null,
    double VolumeSizeInGb = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.variantName">VariantName</a></code> | <code>string</code> | The name of the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.capacityReservationConfig">CapacityReservationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a></code> | Settings for the capacity reservation for the compute instances that SageMaker AI reserves for an endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.containerStartupHealthCheckTimeoutInSeconds">ContainerStartupHealthCheckTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, for your inference container to pass health check by SageMaker Hosting. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.coreDumpConfig">CoreDumpConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a></code> | Specifies configuration for a core dump from the model container when the process crashes. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.enableSsmAccess">EnableSsmAccess</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | You can use this parameter to turn on native AWS Systems Manager (SSM) access for a production variant behind an endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.inferenceAmiVersion">InferenceAmiVersion</a></code> | <code>string</code> | Specifies an option from a collection of preconfigured Amazon Machine Image (AMI) images. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.initialInstanceCount">InitialInstanceCount</a></code> | <code>double</code> | Number of instances to launch initially. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.initialVariantWeight">InitialVariantWeight</a></code> | <code>double</code> | Determines initial traffic distribution among all of the models that you specify in the endpoint configuration. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.instancePools">InstancePools</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]</code> | A list of instance pools for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.instanceType">InstanceType</a></code> | <code>string</code> | The ML compute instance type. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.managedInstanceScaling">ManagedInstanceScaling</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a></code> | Settings that control the range in the number of instances that the endpoint provisions as it scales up or down to accommodate traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.modelDataDownloadTimeoutInSeconds">ModelDataDownloadTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, to download and extract the model that you want to host from Amazon S3 to the individual inference instance associated with this production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.modelName">ModelName</a></code> | <code>string</code> | The name of the model that you want to host. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.routingConfig">RoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a></code> | Settings that control how the endpoint routes incoming traffic to the instances that the endpoint hosts. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.serverlessConfig">ServerlessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a></code> | The serverless configuration for an endpoint. Specifies a serverless endpoint configuration instead of an instance-based endpoint configuration. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.variantInstanceProvisionTimeoutInSeconds">VariantInstanceProvisionTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, for provisioning instances for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.volumeSizeInGb">VolumeSizeInGb</a></code> | <code>double</code> | The size, in GB, of the ML storage volume attached to individual inference instance associated with the production variant. |

---

##### `VariantName`<sup>Required</sup> <a name="VariantName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.variantName"></a>

```csharp
public string VariantName { get; set; }
```

- *Type:* string

The name of the production variant.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#variant_name | SagemakerEndpointConfigA#variant_name}

---

##### `CapacityReservationConfig`<sup>Optional</sup> <a name="CapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.capacityReservationConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCapacityReservationConfig CapacityReservationConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a>

Settings for the capacity reservation for the compute instances that SageMaker AI reserves for an endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capacity_reservation_config | SagemakerEndpointConfigA#capacity_reservation_config}

---

##### `ContainerStartupHealthCheckTimeoutInSeconds`<sup>Optional</sup> <a name="ContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.containerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, for your inference container to pass health check by SageMaker Hosting.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#container_startup_health_check_timeout_in_seconds | SagemakerEndpointConfigA#container_startup_health_check_timeout_in_seconds}

---

##### `CoreDumpConfig`<sup>Optional</sup> <a name="CoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.coreDumpConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCoreDumpConfig CoreDumpConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a>

Specifies configuration for a core dump from the model container when the process crashes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#core_dump_config | SagemakerEndpointConfigA#core_dump_config}

---

##### `EnableSsmAccess`<sup>Optional</sup> <a name="EnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.enableSsmAccess"></a>

```csharp
public bool|IResolvable EnableSsmAccess { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

You can use this parameter to turn on native AWS Systems Manager (SSM) access for a production variant behind an endpoint.

By default, SSM access is disabled for all production variants behind an endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_ssm_access | SagemakerEndpointConfigA#enable_ssm_access}

---

##### `InferenceAmiVersion`<sup>Optional</sup> <a name="InferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.inferenceAmiVersion"></a>

```csharp
public string InferenceAmiVersion { get; set; }
```

- *Type:* string

Specifies an option from a collection of preconfigured Amazon Machine Image (AMI) images.

Each image is configured by AWS with a set of software and driver versions. AWS optimizes these configurations for different machine learning workloads. By selecting an AMI version, you can ensure that your inference environment is compatible with specific software requirements, such as CUDA driver versions, Linux kernel versions, or AWS Neuron driver versions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#inference_ami_version | SagemakerEndpointConfigA#inference_ami_version}

---

##### `InitialInstanceCount`<sup>Optional</sup> <a name="InitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.initialInstanceCount"></a>

```csharp
public double InitialInstanceCount { get; set; }
```

- *Type:* double

Number of instances to launch initially.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#initial_instance_count | SagemakerEndpointConfigA#initial_instance_count}

---

##### `InitialVariantWeight`<sup>Optional</sup> <a name="InitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.initialVariantWeight"></a>

```csharp
public double InitialVariantWeight { get; set; }
```

- *Type:* double

Determines initial traffic distribution among all of the models that you specify in the endpoint configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#initial_variant_weight | SagemakerEndpointConfigA#initial_variant_weight}

---

##### `InstancePools`<sup>Optional</sup> <a name="InstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.instancePools"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools[] InstancePools { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]

A list of instance pools for the production variant.

Each instance pool specifies an instance type and its priority for provisioning. Use instance pools to configure heterogeneous endpoints that deploy models across multiple instance types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_pools | SagemakerEndpointConfigA#instance_pools}

---

##### `InstanceType`<sup>Optional</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.instanceType"></a>

```csharp
public string InstanceType { get; set; }
```

- *Type:* string

The ML compute instance type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_type | SagemakerEndpointConfigA#instance_type}

---

##### `ManagedInstanceScaling`<sup>Optional</sup> <a name="ManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.managedInstanceScaling"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsManagedInstanceScaling ManagedInstanceScaling { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a>

Settings that control the range in the number of instances that the endpoint provisions as it scales up or down to accommodate traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#managed_instance_scaling | SagemakerEndpointConfigA#managed_instance_scaling}

---

##### `ModelDataDownloadTimeoutInSeconds`<sup>Optional</sup> <a name="ModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.modelDataDownloadTimeoutInSeconds"></a>

```csharp
public double ModelDataDownloadTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, to download and extract the model that you want to host from Amazon S3 to the individual inference instance associated with this production variant.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_data_download_timeout_in_seconds | SagemakerEndpointConfigA#model_data_download_timeout_in_seconds}

---

##### `ModelName`<sup>Optional</sup> <a name="ModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.modelName"></a>

```csharp
public string ModelName { get; set; }
```

- *Type:* string

The name of the model that you want to host.

This is the name that you specified when creating the model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_name | SagemakerEndpointConfigA#model_name}

---

##### `RoutingConfig`<sup>Optional</sup> <a name="RoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.routingConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsRoutingConfig RoutingConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a>

Settings that control how the endpoint routes incoming traffic to the instances that the endpoint hosts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#routing_config | SagemakerEndpointConfigA#routing_config}

---

##### `ServerlessConfig`<sup>Optional</sup> <a name="ServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.serverlessConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsServerlessConfig ServerlessConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a>

The serverless configuration for an endpoint. Specifies a serverless endpoint configuration instead of an instance-based endpoint configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#serverless_config | SagemakerEndpointConfigA#serverless_config}

---

##### `VariantInstanceProvisionTimeoutInSeconds`<sup>Optional</sup> <a name="VariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.variantInstanceProvisionTimeoutInSeconds"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, for provisioning instances for the production variant.

When SageMaker encounters an insufficient capacity error while provisioning instances, it retries with the next instance pool (if configured) or waits until the timeout expires. This timeout applies only to capacity provisioning and does not include the time for model download or container startup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#variant_instance_provision_timeout_in_seconds | SagemakerEndpointConfigA#variant_instance_provision_timeout_in_seconds}

---

##### `VolumeSizeInGb`<sup>Optional</sup> <a name="VolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants.property.volumeSizeInGb"></a>

```csharp
public double VolumeSizeInGb { get; set; }
```

- *Type:* double

The size, in GB, of the ML storage volume attached to individual inference instance associated with the production variant.

Currently only Amazon EBS gp2 storage volumes are supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#volume_size_in_gb | SagemakerEndpointConfigA#volume_size_in_gb}

---

### SagemakerEndpointConfigProductionVariantsCapacityReservationConfig <a name="SagemakerEndpointConfigProductionVariantsCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsCapacityReservationConfig {
    string CapacityReservationPreference = null,
    string MlReservationArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig.property.capacityReservationPreference">CapacityReservationPreference</a></code> | <code>string</code> | Options that you can choose for the capacity reservation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig.property.mlReservationArn">MlReservationArn</a></code> | <code>string</code> | The Amazon Resource Name (ARN) that uniquely identifies the ML capacity reservation that SageMaker AI applies when it deploys the endpoint. |

---

##### `CapacityReservationPreference`<sup>Optional</sup> <a name="CapacityReservationPreference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig.property.capacityReservationPreference"></a>

```csharp
public string CapacityReservationPreference { get; set; }
```

- *Type:* string

Options that you can choose for the capacity reservation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capacity_reservation_preference | SagemakerEndpointConfigA#capacity_reservation_preference}

---

##### `MlReservationArn`<sup>Optional</sup> <a name="MlReservationArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig.property.mlReservationArn"></a>

```csharp
public string MlReservationArn { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) that uniquely identifies the ML capacity reservation that SageMaker AI applies when it deploys the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#ml_reservation_arn | SagemakerEndpointConfigA#ml_reservation_arn}

---

### SagemakerEndpointConfigProductionVariantsCoreDumpConfig <a name="SagemakerEndpointConfigProductionVariantsCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsCoreDumpConfig {
    string DestinationS3Uri = null,
    string KmsKeyId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig.property.destinationS3Uri">DestinationS3Uri</a></code> | <code>string</code> | The Amazon S3 bucket to send the core dump to. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | The AWS Key Management Service (AWS KMS) key that SageMaker uses to encrypt the core dump data at rest using Amazon S3 server-side encryption. |

---

##### `DestinationS3Uri`<sup>Optional</sup> <a name="DestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig.property.destinationS3Uri"></a>

```csharp
public string DestinationS3Uri { get; set; }
```

- *Type:* string

The Amazon S3 bucket to send the core dump to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#destination_s3_uri | SagemakerEndpointConfigA#destination_s3_uri}

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; set; }
```

- *Type:* string

The AWS Key Management Service (AWS KMS) key that SageMaker uses to encrypt the core dump data at rest using Amazon S3 server-side encryption.

If you use a KMS key ID or an alias of your KMS key, the SageMaker execution role must include permissions to call kms:Encrypt.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#kms_key_id | SagemakerEndpointConfigA#kms_key_id}

---

### SagemakerEndpointConfigProductionVariantsInstancePools <a name="SagemakerEndpointConfigProductionVariantsInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsInstancePools {
    string InstanceType = null,
    string ModelNameOverride = null,
    double Priority = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.instanceType">InstanceType</a></code> | <code>string</code> | The ML compute instance type for the instance pool. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.modelNameOverride">ModelNameOverride</a></code> | <code>string</code> | The name of a SageMaker model to use for this instance pool instead of the model specified for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.priority">Priority</a></code> | <code>double</code> | The priority for the instance pool. |

---

##### `InstanceType`<sup>Optional</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.instanceType"></a>

```csharp
public string InstanceType { get; set; }
```

- *Type:* string

The ML compute instance type for the instance pool.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_type | SagemakerEndpointConfigA#instance_type}

---

##### `ModelNameOverride`<sup>Optional</sup> <a name="ModelNameOverride" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.modelNameOverride"></a>

```csharp
public string ModelNameOverride { get; set; }
```

- *Type:* string

The name of a SageMaker model to use for this instance pool instead of the model specified for the production variant.

Use this to deploy a different model optimized for the instance type in this pool.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_name_override | SagemakerEndpointConfigA#model_name_override}

---

##### `Priority`<sup>Optional</sup> <a name="Priority" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools.property.priority"></a>

```csharp
public double Priority { get; set; }
```

- *Type:* double

The priority for the instance pool.

SageMaker attempts to provision instances in order of priority, starting with the lowest value. If instances for a higher-priority pool are unavailable, SageMaker attempts to provision from the next pool. Valid values: 1 to 5, where 1 is the highest priority.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#priority | SagemakerEndpointConfigA#priority}

---

### SagemakerEndpointConfigProductionVariantsManagedInstanceScaling <a name="SagemakerEndpointConfigProductionVariantsManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsManagedInstanceScaling {
    double MaxInstanceCount = null,
    double MinInstanceCount = null,
    SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy ScaleInPolicy = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.maxInstanceCount">MaxInstanceCount</a></code> | <code>double</code> | The maximum number of instances that the endpoint can provision when it scales up to accommodate an increase in traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.minInstanceCount">MinInstanceCount</a></code> | <code>double</code> | The minimum number of instances that the endpoint must retain when it scales down to accommodate a decrease in traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.scaleInPolicy">ScaleInPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a></code> | Configures the scale-in behavior for managed instance scaling. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.status">Status</a></code> | <code>string</code> | Indicates whether managed instance scaling is enabled. |

---

##### `MaxInstanceCount`<sup>Optional</sup> <a name="MaxInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.maxInstanceCount"></a>

```csharp
public double MaxInstanceCount { get; set; }
```

- *Type:* double

The maximum number of instances that the endpoint can provision when it scales up to accommodate an increase in traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_instance_count | SagemakerEndpointConfigA#max_instance_count}

---

##### `MinInstanceCount`<sup>Optional</sup> <a name="MinInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.minInstanceCount"></a>

```csharp
public double MinInstanceCount { get; set; }
```

- *Type:* double

The minimum number of instances that the endpoint must retain when it scales down to accommodate a decrease in traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#min_instance_count | SagemakerEndpointConfigA#min_instance_count}

---

##### `ScaleInPolicy`<sup>Optional</sup> <a name="ScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.scaleInPolicy"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy ScaleInPolicy { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a>

Configures the scale-in behavior for managed instance scaling.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#scale_in_policy | SagemakerEndpointConfigA#scale_in_policy}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Indicates whether managed instance scaling is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#status | SagemakerEndpointConfigA#status}

---

### SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy <a name="SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy {
    double CooldownInMinutes = null,
    double MaximumStepSize = null,
    string Strategy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.cooldownInMinutes">CooldownInMinutes</a></code> | <code>double</code> | The cooldown period, in minutes, after the last endpoint operation before the endpoint evaluates consolidation scale-in opportunities. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.maximumStepSize">MaximumStepSize</a></code> | <code>double</code> | The maximum number of instances that the endpoint can terminate at a time during a consolidation scale-in operation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.strategy">Strategy</a></code> | <code>string</code> | The strategy for scaling in instances. |

---

##### `CooldownInMinutes`<sup>Optional</sup> <a name="CooldownInMinutes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.cooldownInMinutes"></a>

```csharp
public double CooldownInMinutes { get; set; }
```

- *Type:* double

The cooldown period, in minutes, after the last endpoint operation before the endpoint evaluates consolidation scale-in opportunities.

Valid values are 5 to 1440. The default is 20.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#cooldown_in_minutes | SagemakerEndpointConfigA#cooldown_in_minutes}

---

##### `MaximumStepSize`<sup>Optional</sup> <a name="MaximumStepSize" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.maximumStepSize"></a>

```csharp
public double MaximumStepSize { get; set; }
```

- *Type:* double

The maximum number of instances that the endpoint can terminate at a time during a consolidation scale-in operation.

Valid values are 1 to 100. The default is 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#maximum_step_size | SagemakerEndpointConfigA#maximum_step_size}

---

##### `Strategy`<sup>Optional</sup> <a name="Strategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy.property.strategy"></a>

```csharp
public string Strategy { get; set; }
```

- *Type:* string

The strategy for scaling in instances.

IDLE_RELEASE releases instances that have no hosted inference component copies. CONSOLIDATION consolidates inference component copies onto fewer instances to release more instances.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#strategy | SagemakerEndpointConfigA#strategy}

---

### SagemakerEndpointConfigProductionVariantsRoutingConfig <a name="SagemakerEndpointConfigProductionVariantsRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsRoutingConfig {
    SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig PrefixAwareRoutingConfig = null,
    string RoutingStrategy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig.property.prefixAwareRoutingConfig">PrefixAwareRoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a></code> | The configuration for prefix-aware routing. Specify this property only when you set RoutingStrategy to PREFIX_AWARE. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig.property.routingStrategy">RoutingStrategy</a></code> | <code>string</code> | Sets how the endpoint routes incoming traffic. |

---

##### `PrefixAwareRoutingConfig`<sup>Optional</sup> <a name="PrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig.property.prefixAwareRoutingConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig PrefixAwareRoutingConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a>

The configuration for prefix-aware routing. Specify this property only when you set RoutingStrategy to PREFIX_AWARE.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#prefix_aware_routing_config | SagemakerEndpointConfigA#prefix_aware_routing_config}

---

##### `RoutingStrategy`<sup>Optional</sup> <a name="RoutingStrategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig.property.routingStrategy"></a>

```csharp
public string RoutingStrategy { get; set; }
```

- *Type:* string

Sets how the endpoint routes incoming traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#routing_strategy | SagemakerEndpointConfigA#routing_strategy}

---

### SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig <a name="SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig {
    double ConcurrencyThreshold = null,
    double PrefixLength = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.concurrencyThreshold">ConcurrencyThreshold</a></code> | <code>double</code> | The maximum number of in-flight requests on the target instance before the endpoint routes to another instance. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.prefixLength">PrefixLength</a></code> | <code>double</code> | The maximum length of the prefix used for routing decisions. |

---

##### `ConcurrencyThreshold`<sup>Optional</sup> <a name="ConcurrencyThreshold" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.concurrencyThreshold"></a>

```csharp
public double ConcurrencyThreshold { get; set; }
```

- *Type:* double

The maximum number of in-flight requests on the target instance before the endpoint routes to another instance.

Required when RoutingStrategy is PREFIX_AWARE. Valid values are 1 to 1024.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#concurrency_threshold | SagemakerEndpointConfigA#concurrency_threshold}

---

##### `PrefixLength`<sup>Optional</sup> <a name="PrefixLength" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.prefixLength"></a>

```csharp
public double PrefixLength { get; set; }
```

- *Type:* double

The maximum length of the prefix used for routing decisions.

Required when RoutingStrategy is PREFIX_AWARE. Valid values are 1024 to 65536.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#prefix_length | SagemakerEndpointConfigA#prefix_length}

---

### SagemakerEndpointConfigProductionVariantsServerlessConfig <a name="SagemakerEndpointConfigProductionVariantsServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsServerlessConfig {
    double MaxConcurrency = null,
    double MemorySizeInMb = null,
    double ProvisionedConcurrency = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.maxConcurrency">MaxConcurrency</a></code> | <code>double</code> | The maximum number of concurrent invocations your serverless endpoint can process. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.memorySizeInMb">MemorySizeInMb</a></code> | <code>double</code> | The memory size of your serverless endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.provisionedConcurrency">ProvisionedConcurrency</a></code> | <code>double</code> | The amount of provisioned concurrency to allocate for the serverless endpoint. Should be less than or equal to MaxConcurrency. |

---

##### `MaxConcurrency`<sup>Optional</sup> <a name="MaxConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.maxConcurrency"></a>

```csharp
public double MaxConcurrency { get; set; }
```

- *Type:* double

The maximum number of concurrent invocations your serverless endpoint can process.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_concurrency | SagemakerEndpointConfigA#max_concurrency}

---

##### `MemorySizeInMb`<sup>Optional</sup> <a name="MemorySizeInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.memorySizeInMb"></a>

```csharp
public double MemorySizeInMb { get; set; }
```

- *Type:* double

The memory size of your serverless endpoint.

Valid values are in 1 GB increments: 1024 MB, 2048 MB, 3072 MB, 4096 MB, 5120 MB, or 6144 MB.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#memory_size_in_mb | SagemakerEndpointConfigA#memory_size_in_mb}

---

##### `ProvisionedConcurrency`<sup>Optional</sup> <a name="ProvisionedConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig.property.provisionedConcurrency"></a>

```csharp
public double ProvisionedConcurrency { get; set; }
```

- *Type:* double

The amount of provisioned concurrency to allocate for the serverless endpoint. Should be less than or equal to MaxConcurrency.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#provisioned_concurrency | SagemakerEndpointConfigA#provisioned_concurrency}

---

### SagemakerEndpointConfigShadowProductionVariants <a name="SagemakerEndpointConfigShadowProductionVariants" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariants {
    SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig CapacityReservationConfig = null,
    double ContainerStartupHealthCheckTimeoutInSeconds = null,
    SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig CoreDumpConfig = null,
    bool|IResolvable EnableSsmAccess = null,
    string InferenceAmiVersion = null,
    double InitialInstanceCount = null,
    double InitialVariantWeight = null,
    IResolvable|SagemakerEndpointConfigShadowProductionVariantsInstancePools[] InstancePools = null,
    string InstanceType = null,
    SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling ManagedInstanceScaling = null,
    double ModelDataDownloadTimeoutInSeconds = null,
    string ModelName = null,
    SagemakerEndpointConfigShadowProductionVariantsRoutingConfig RoutingConfig = null,
    SagemakerEndpointConfigShadowProductionVariantsServerlessConfig ServerlessConfig = null,
    double VariantInstanceProvisionTimeoutInSeconds = null,
    string VariantName = null,
    double VolumeSizeInGb = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.capacityReservationConfig">CapacityReservationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig</a></code> | Settings for the capacity reservation for the compute instances that SageMaker AI reserves for an endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.containerStartupHealthCheckTimeoutInSeconds">ContainerStartupHealthCheckTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, for your inference container to pass health check by SageMaker Hosting. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.coreDumpConfig">CoreDumpConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig">SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig</a></code> | Specifies configuration for a core dump from the model container when the process crashes. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.enableSsmAccess">EnableSsmAccess</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | You can use this parameter to turn on native AWS Systems Manager (SSM) access for a production variant behind an endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.inferenceAmiVersion">InferenceAmiVersion</a></code> | <code>string</code> | Specifies an option from a collection of preconfigured Amazon Machine Image (AMI) images. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.initialInstanceCount">InitialInstanceCount</a></code> | <code>double</code> | Number of instances to launch initially. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.initialVariantWeight">InitialVariantWeight</a></code> | <code>double</code> | Determines initial traffic distribution among all of the models that you specify in the endpoint configuration. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.instancePools">InstancePools</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools">SagemakerEndpointConfigShadowProductionVariantsInstancePools</a>[]</code> | A list of instance pools for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.instanceType">InstanceType</a></code> | <code>string</code> | The ML compute instance type. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.managedInstanceScaling">ManagedInstanceScaling</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling</a></code> | Settings that control the range in the number of instances that the endpoint provisions as it scales up or down to accommodate traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.modelDataDownloadTimeoutInSeconds">ModelDataDownloadTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, to download and extract the model that you want to host from Amazon S3 to the individual inference instance associated with this production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.modelName">ModelName</a></code> | <code>string</code> | The name of the model that you want to host. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.routingConfig">RoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfig</a></code> | Settings that control how the endpoint routes incoming traffic to the instances that the endpoint hosts. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.serverlessConfig">ServerlessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig">SagemakerEndpointConfigShadowProductionVariantsServerlessConfig</a></code> | The serverless configuration for an endpoint. Specifies a serverless endpoint configuration instead of an instance-based endpoint configuration. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.variantInstanceProvisionTimeoutInSeconds">VariantInstanceProvisionTimeoutInSeconds</a></code> | <code>double</code> | The timeout value, in seconds, for provisioning instances for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.variantName">VariantName</a></code> | <code>string</code> | The name of the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.volumeSizeInGb">VolumeSizeInGb</a></code> | <code>double</code> | The size, in GB, of the ML storage volume attached to individual inference instance associated with the production variant. |

---

##### `CapacityReservationConfig`<sup>Optional</sup> <a name="CapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.capacityReservationConfig"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig CapacityReservationConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig</a>

Settings for the capacity reservation for the compute instances that SageMaker AI reserves for an endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capacity_reservation_config | SagemakerEndpointConfigA#capacity_reservation_config}

---

##### `ContainerStartupHealthCheckTimeoutInSeconds`<sup>Optional</sup> <a name="ContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.containerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, for your inference container to pass health check by SageMaker Hosting.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#container_startup_health_check_timeout_in_seconds | SagemakerEndpointConfigA#container_startup_health_check_timeout_in_seconds}

---

##### `CoreDumpConfig`<sup>Optional</sup> <a name="CoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.coreDumpConfig"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig CoreDumpConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig">SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig</a>

Specifies configuration for a core dump from the model container when the process crashes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#core_dump_config | SagemakerEndpointConfigA#core_dump_config}

---

##### `EnableSsmAccess`<sup>Optional</sup> <a name="EnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.enableSsmAccess"></a>

```csharp
public bool|IResolvable EnableSsmAccess { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

You can use this parameter to turn on native AWS Systems Manager (SSM) access for a production variant behind an endpoint.

By default, SSM access is disabled for all production variants behind an endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#enable_ssm_access | SagemakerEndpointConfigA#enable_ssm_access}

---

##### `InferenceAmiVersion`<sup>Optional</sup> <a name="InferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.inferenceAmiVersion"></a>

```csharp
public string InferenceAmiVersion { get; set; }
```

- *Type:* string

Specifies an option from a collection of preconfigured Amazon Machine Image (AMI) images.

Each image is configured by AWS with a set of software and driver versions. AWS optimizes these configurations for different machine learning workloads. By selecting an AMI version, you can ensure that your inference environment is compatible with specific software requirements, such as CUDA driver versions, Linux kernel versions, or AWS Neuron driver versions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#inference_ami_version | SagemakerEndpointConfigA#inference_ami_version}

---

##### `InitialInstanceCount`<sup>Optional</sup> <a name="InitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.initialInstanceCount"></a>

```csharp
public double InitialInstanceCount { get; set; }
```

- *Type:* double

Number of instances to launch initially.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#initial_instance_count | SagemakerEndpointConfigA#initial_instance_count}

---

##### `InitialVariantWeight`<sup>Optional</sup> <a name="InitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.initialVariantWeight"></a>

```csharp
public double InitialVariantWeight { get; set; }
```

- *Type:* double

Determines initial traffic distribution among all of the models that you specify in the endpoint configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#initial_variant_weight | SagemakerEndpointConfigA#initial_variant_weight}

---

##### `InstancePools`<sup>Optional</sup> <a name="InstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.instancePools"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsInstancePools[] InstancePools { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools">SagemakerEndpointConfigShadowProductionVariantsInstancePools</a>[]

A list of instance pools for the production variant.

Each instance pool specifies an instance type and its priority for provisioning. Use instance pools to configure heterogeneous endpoints that deploy models across multiple instance types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_pools | SagemakerEndpointConfigA#instance_pools}

---

##### `InstanceType`<sup>Optional</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.instanceType"></a>

```csharp
public string InstanceType { get; set; }
```

- *Type:* string

The ML compute instance type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_type | SagemakerEndpointConfigA#instance_type}

---

##### `ManagedInstanceScaling`<sup>Optional</sup> <a name="ManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.managedInstanceScaling"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling ManagedInstanceScaling { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling</a>

Settings that control the range in the number of instances that the endpoint provisions as it scales up or down to accommodate traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#managed_instance_scaling | SagemakerEndpointConfigA#managed_instance_scaling}

---

##### `ModelDataDownloadTimeoutInSeconds`<sup>Optional</sup> <a name="ModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.modelDataDownloadTimeoutInSeconds"></a>

```csharp
public double ModelDataDownloadTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, to download and extract the model that you want to host from Amazon S3 to the individual inference instance associated with this production variant.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_data_download_timeout_in_seconds | SagemakerEndpointConfigA#model_data_download_timeout_in_seconds}

---

##### `ModelName`<sup>Optional</sup> <a name="ModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.modelName"></a>

```csharp
public string ModelName { get; set; }
```

- *Type:* string

The name of the model that you want to host.

This is the name that you specified when creating the model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_name | SagemakerEndpointConfigA#model_name}

---

##### `RoutingConfig`<sup>Optional</sup> <a name="RoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.routingConfig"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsRoutingConfig RoutingConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfig</a>

Settings that control how the endpoint routes incoming traffic to the instances that the endpoint hosts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#routing_config | SagemakerEndpointConfigA#routing_config}

---

##### `ServerlessConfig`<sup>Optional</sup> <a name="ServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.serverlessConfig"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsServerlessConfig ServerlessConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig">SagemakerEndpointConfigShadowProductionVariantsServerlessConfig</a>

The serverless configuration for an endpoint. Specifies a serverless endpoint configuration instead of an instance-based endpoint configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#serverless_config | SagemakerEndpointConfigA#serverless_config}

---

##### `VariantInstanceProvisionTimeoutInSeconds`<sup>Optional</sup> <a name="VariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.variantInstanceProvisionTimeoutInSeconds"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSeconds { get; set; }
```

- *Type:* double

The timeout value, in seconds, for provisioning instances for the production variant.

When SageMaker encounters an insufficient capacity error while provisioning instances, it retries with the next instance pool (if configured) or waits until the timeout expires. This timeout applies only to capacity provisioning and does not include the time for model download or container startup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#variant_instance_provision_timeout_in_seconds | SagemakerEndpointConfigA#variant_instance_provision_timeout_in_seconds}

---

##### `VariantName`<sup>Optional</sup> <a name="VariantName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.variantName"></a>

```csharp
public string VariantName { get; set; }
```

- *Type:* string

The name of the production variant.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#variant_name | SagemakerEndpointConfigA#variant_name}

---

##### `VolumeSizeInGb`<sup>Optional</sup> <a name="VolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants.property.volumeSizeInGb"></a>

```csharp
public double VolumeSizeInGb { get; set; }
```

- *Type:* double

The size, in GB, of the ML storage volume attached to individual inference instance associated with the production variant.

Currently only Amazon EBS gp2 storage volumes are supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#volume_size_in_gb | SagemakerEndpointConfigA#volume_size_in_gb}

---

### SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig <a name="SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig {
    string CapacityReservationPreference = null,
    string MlReservationArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig.property.capacityReservationPreference">CapacityReservationPreference</a></code> | <code>string</code> | Options that you can choose for the capacity reservation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig.property.mlReservationArn">MlReservationArn</a></code> | <code>string</code> | The Amazon Resource Name (ARN) that uniquely identifies the ML capacity reservation that SageMaker AI applies when it deploys the endpoint. |

---

##### `CapacityReservationPreference`<sup>Optional</sup> <a name="CapacityReservationPreference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig.property.capacityReservationPreference"></a>

```csharp
public string CapacityReservationPreference { get; set; }
```

- *Type:* string

Options that you can choose for the capacity reservation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#capacity_reservation_preference | SagemakerEndpointConfigA#capacity_reservation_preference}

---

##### `MlReservationArn`<sup>Optional</sup> <a name="MlReservationArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig.property.mlReservationArn"></a>

```csharp
public string MlReservationArn { get; set; }
```

- *Type:* string

The Amazon Resource Name (ARN) that uniquely identifies the ML capacity reservation that SageMaker AI applies when it deploys the endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#ml_reservation_arn | SagemakerEndpointConfigA#ml_reservation_arn}

---

### SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig <a name="SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig {
    string DestinationS3Uri = null,
    string KmsKeyId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig.property.destinationS3Uri">DestinationS3Uri</a></code> | <code>string</code> | The Amazon S3 bucket to send the core dump to. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | The AWS Key Management Service (AWS KMS) key that SageMaker uses to encrypt the core dump data at rest using Amazon S3 server-side encryption. |

---

##### `DestinationS3Uri`<sup>Optional</sup> <a name="DestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig.property.destinationS3Uri"></a>

```csharp
public string DestinationS3Uri { get; set; }
```

- *Type:* string

The Amazon S3 bucket to send the core dump to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#destination_s3_uri | SagemakerEndpointConfigA#destination_s3_uri}

---

##### `KmsKeyId`<sup>Optional</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; set; }
```

- *Type:* string

The AWS Key Management Service (AWS KMS) key that SageMaker uses to encrypt the core dump data at rest using Amazon S3 server-side encryption.

If you use a KMS key ID or an alias of your KMS key, the SageMaker execution role must include permissions to call kms:Encrypt.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#kms_key_id | SagemakerEndpointConfigA#kms_key_id}

---

### SagemakerEndpointConfigShadowProductionVariantsInstancePools <a name="SagemakerEndpointConfigShadowProductionVariantsInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsInstancePools {
    string InstanceType = null,
    string ModelNameOverride = null,
    double Priority = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.instanceType">InstanceType</a></code> | <code>string</code> | The ML compute instance type for the instance pool. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.modelNameOverride">ModelNameOverride</a></code> | <code>string</code> | The name of a SageMaker model to use for this instance pool instead of the model specified for the production variant. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.priority">Priority</a></code> | <code>double</code> | The priority for the instance pool. |

---

##### `InstanceType`<sup>Optional</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.instanceType"></a>

```csharp
public string InstanceType { get; set; }
```

- *Type:* string

The ML compute instance type for the instance pool.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#instance_type | SagemakerEndpointConfigA#instance_type}

---

##### `ModelNameOverride`<sup>Optional</sup> <a name="ModelNameOverride" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.modelNameOverride"></a>

```csharp
public string ModelNameOverride { get; set; }
```

- *Type:* string

The name of a SageMaker model to use for this instance pool instead of the model specified for the production variant.

Use this to deploy a different model optimized for the instance type in this pool.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#model_name_override | SagemakerEndpointConfigA#model_name_override}

---

##### `Priority`<sup>Optional</sup> <a name="Priority" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools.property.priority"></a>

```csharp
public double Priority { get; set; }
```

- *Type:* double

The priority for the instance pool.

SageMaker attempts to provision instances in order of priority, starting with the lowest value. If instances for a higher-priority pool are unavailable, SageMaker attempts to provision from the next pool. Valid values: 1 to 5, where 1 is the highest priority.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#priority | SagemakerEndpointConfigA#priority}

---

### SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling <a name="SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling {
    double MaxInstanceCount = null,
    double MinInstanceCount = null,
    SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy ScaleInPolicy = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.maxInstanceCount">MaxInstanceCount</a></code> | <code>double</code> | The maximum number of instances that the endpoint can provision when it scales up to accommodate an increase in traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.minInstanceCount">MinInstanceCount</a></code> | <code>double</code> | The minimum number of instances that the endpoint must retain when it scales down to accommodate a decrease in traffic. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.scaleInPolicy">ScaleInPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy</a></code> | Configures the scale-in behavior for managed instance scaling. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.status">Status</a></code> | <code>string</code> | Indicates whether managed instance scaling is enabled. |

---

##### `MaxInstanceCount`<sup>Optional</sup> <a name="MaxInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.maxInstanceCount"></a>

```csharp
public double MaxInstanceCount { get; set; }
```

- *Type:* double

The maximum number of instances that the endpoint can provision when it scales up to accommodate an increase in traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_instance_count | SagemakerEndpointConfigA#max_instance_count}

---

##### `MinInstanceCount`<sup>Optional</sup> <a name="MinInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.minInstanceCount"></a>

```csharp
public double MinInstanceCount { get; set; }
```

- *Type:* double

The minimum number of instances that the endpoint must retain when it scales down to accommodate a decrease in traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#min_instance_count | SagemakerEndpointConfigA#min_instance_count}

---

##### `ScaleInPolicy`<sup>Optional</sup> <a name="ScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.scaleInPolicy"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy ScaleInPolicy { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy</a>

Configures the scale-in behavior for managed instance scaling.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#scale_in_policy | SagemakerEndpointConfigA#scale_in_policy}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Indicates whether managed instance scaling is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#status | SagemakerEndpointConfigA#status}

---

### SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy <a name="SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy {
    double CooldownInMinutes = null,
    double MaximumStepSize = null,
    string Strategy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.cooldownInMinutes">CooldownInMinutes</a></code> | <code>double</code> | The cooldown period, in minutes, after the last endpoint operation before the endpoint evaluates consolidation scale-in opportunities. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.maximumStepSize">MaximumStepSize</a></code> | <code>double</code> | The maximum number of instances that the endpoint can terminate at a time during a consolidation scale-in operation. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.strategy">Strategy</a></code> | <code>string</code> | The strategy for scaling in instances. |

---

##### `CooldownInMinutes`<sup>Optional</sup> <a name="CooldownInMinutes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.cooldownInMinutes"></a>

```csharp
public double CooldownInMinutes { get; set; }
```

- *Type:* double

The cooldown period, in minutes, after the last endpoint operation before the endpoint evaluates consolidation scale-in opportunities.

Valid values are 5 to 1440. The default is 20.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#cooldown_in_minutes | SagemakerEndpointConfigA#cooldown_in_minutes}

---

##### `MaximumStepSize`<sup>Optional</sup> <a name="MaximumStepSize" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.maximumStepSize"></a>

```csharp
public double MaximumStepSize { get; set; }
```

- *Type:* double

The maximum number of instances that the endpoint can terminate at a time during a consolidation scale-in operation.

Valid values are 1 to 100. The default is 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#maximum_step_size | SagemakerEndpointConfigA#maximum_step_size}

---

##### `Strategy`<sup>Optional</sup> <a name="Strategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScalingScaleInPolicy.property.strategy"></a>

```csharp
public string Strategy { get; set; }
```

- *Type:* string

The strategy for scaling in instances.

IDLE_RELEASE releases instances that have no hosted inference component copies. CONSOLIDATION consolidates inference component copies onto fewer instances to release more instances.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#strategy | SagemakerEndpointConfigA#strategy}

---

### SagemakerEndpointConfigShadowProductionVariantsRoutingConfig <a name="SagemakerEndpointConfigShadowProductionVariantsRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsRoutingConfig {
    SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig PrefixAwareRoutingConfig = null,
    string RoutingStrategy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig.property.prefixAwareRoutingConfig">PrefixAwareRoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a></code> | The configuration for prefix-aware routing. Specify this property only when you set RoutingStrategy to PREFIX_AWARE. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig.property.routingStrategy">RoutingStrategy</a></code> | <code>string</code> | Sets how the endpoint routes incoming traffic. |

---

##### `PrefixAwareRoutingConfig`<sup>Optional</sup> <a name="PrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig.property.prefixAwareRoutingConfig"></a>

```csharp
public SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig PrefixAwareRoutingConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a>

The configuration for prefix-aware routing. Specify this property only when you set RoutingStrategy to PREFIX_AWARE.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#prefix_aware_routing_config | SagemakerEndpointConfigA#prefix_aware_routing_config}

---

##### `RoutingStrategy`<sup>Optional</sup> <a name="RoutingStrategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig.property.routingStrategy"></a>

```csharp
public string RoutingStrategy { get; set; }
```

- *Type:* string

Sets how the endpoint routes incoming traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#routing_strategy | SagemakerEndpointConfigA#routing_strategy}

---

### SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig <a name="SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig {
    double ConcurrencyThreshold = null,
    double PrefixLength = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.concurrencyThreshold">ConcurrencyThreshold</a></code> | <code>double</code> | The maximum number of in-flight requests on the target instance before the endpoint routes to another instance. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.prefixLength">PrefixLength</a></code> | <code>double</code> | The maximum length of the prefix used for routing decisions. |

---

##### `ConcurrencyThreshold`<sup>Optional</sup> <a name="ConcurrencyThreshold" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.concurrencyThreshold"></a>

```csharp
public double ConcurrencyThreshold { get; set; }
```

- *Type:* double

The maximum number of in-flight requests on the target instance before the endpoint routes to another instance.

Required when RoutingStrategy is PREFIX_AWARE. Valid values are 1 to 1024.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#concurrency_threshold | SagemakerEndpointConfigA#concurrency_threshold}

---

##### `PrefixLength`<sup>Optional</sup> <a name="PrefixLength" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfigPrefixAwareRoutingConfig.property.prefixLength"></a>

```csharp
public double PrefixLength { get; set; }
```

- *Type:* double

The maximum length of the prefix used for routing decisions.

Required when RoutingStrategy is PREFIX_AWARE. Valid values are 1024 to 65536.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#prefix_length | SagemakerEndpointConfigA#prefix_length}

---

### SagemakerEndpointConfigShadowProductionVariantsServerlessConfig <a name="SagemakerEndpointConfigShadowProductionVariantsServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsServerlessConfig {
    double MaxConcurrency = null,
    double MemorySizeInMb = null,
    double ProvisionedConcurrency = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.maxConcurrency">MaxConcurrency</a></code> | <code>double</code> | The maximum number of concurrent invocations your serverless endpoint can process. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.memorySizeInMb">MemorySizeInMb</a></code> | <code>double</code> | The memory size of your serverless endpoint. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.provisionedConcurrency">ProvisionedConcurrency</a></code> | <code>double</code> | The amount of provisioned concurrency to allocate for the serverless endpoint. Should be less than or equal to MaxConcurrency. |

---

##### `MaxConcurrency`<sup>Optional</sup> <a name="MaxConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.maxConcurrency"></a>

```csharp
public double MaxConcurrency { get; set; }
```

- *Type:* double

The maximum number of concurrent invocations your serverless endpoint can process.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#max_concurrency | SagemakerEndpointConfigA#max_concurrency}

---

##### `MemorySizeInMb`<sup>Optional</sup> <a name="MemorySizeInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.memorySizeInMb"></a>

```csharp
public double MemorySizeInMb { get; set; }
```

- *Type:* double

The memory size of your serverless endpoint.

Valid values are in 1 GB increments: 1024 MB, 2048 MB, 3072 MB, 4096 MB, 5120 MB, or 6144 MB.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#memory_size_in_mb | SagemakerEndpointConfigA#memory_size_in_mb}

---

##### `ProvisionedConcurrency`<sup>Optional</sup> <a name="ProvisionedConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig.property.provisionedConcurrency"></a>

```csharp
public double ProvisionedConcurrency { get; set; }
```

- *Type:* double

The amount of provisioned concurrency to allocate for the serverless endpoint. Should be less than or equal to MaxConcurrency.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#provisioned_concurrency | SagemakerEndpointConfigA#provisioned_concurrency}

---

### SagemakerEndpointConfigTags <a name="SagemakerEndpointConfigTags" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags.property.key">Key</a></code> | <code>string</code> | The tag key. Tag keys must be unique per resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags.property.value">Value</a></code> | <code>string</code> | The tag value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The tag key. Tag keys must be unique per resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#key | SagemakerEndpointConfigA#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#value | SagemakerEndpointConfigA#value}

---

### SagemakerEndpointConfigVpcConfig <a name="SagemakerEndpointConfigVpcConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigVpcConfig {
    string[] SecurityGroupIds = null,
    string[] Subnets = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig.property.securityGroupIds">SecurityGroupIds</a></code> | <code>string[]</code> | The VPC security group IDs, in the form sg-xxxxxxxx. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig.property.subnets">Subnets</a></code> | <code>string[]</code> | The ID of the subnets in the VPC to which you want to connect your training job or model. |

---

##### `SecurityGroupIds`<sup>Optional</sup> <a name="SecurityGroupIds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig.property.securityGroupIds"></a>

```csharp
public string[] SecurityGroupIds { get; set; }
```

- *Type:* string[]

The VPC security group IDs, in the form sg-xxxxxxxx.

Specify the security groups for the VPC that is specified in the Subnets field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#security_group_ids | SagemakerEndpointConfigA#security_group_ids}

---

##### `Subnets`<sup>Optional</sup> <a name="Subnets" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig.property.subnets"></a>

```csharp
public string[] Subnets { get; set; }
```

- *Type:* string[]

The ID of the subnets in the VPC to which you want to connect your training job or model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/sagemaker_endpoint_config#subnets | SagemakerEndpointConfigA#subnets}

---

## Classes <a name="Classes" id="Classes"></a>

### SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference <a name="SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.resetMaxConcurrentInvocationsPerInstance">ResetMaxConcurrentInvocationsPerInstance</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxConcurrentInvocationsPerInstance` <a name="ResetMaxConcurrentInvocationsPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.resetMaxConcurrentInvocationsPerInstance"></a>

```csharp
private void ResetMaxConcurrentInvocationsPerInstance()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.maxConcurrentInvocationsPerInstanceInput">MaxConcurrentInvocationsPerInstanceInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.maxConcurrentInvocationsPerInstance">MaxConcurrentInvocationsPerInstance</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `MaxConcurrentInvocationsPerInstanceInput`<sup>Optional</sup> <a name="MaxConcurrentInvocationsPerInstanceInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.maxConcurrentInvocationsPerInstanceInput"></a>

```csharp
public double MaxConcurrentInvocationsPerInstanceInput { get; }
```

- *Type:* double

---

##### `MaxConcurrentInvocationsPerInstance`<sup>Required</sup> <a name="MaxConcurrentInvocationsPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.maxConcurrentInvocationsPerInstance"></a>

```csharp
public double MaxConcurrentInvocationsPerInstance { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigClientConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a>

---


### SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference <a name="SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetErrorTopic">ResetErrorTopic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetIncludeInferenceResponseIn">ResetIncludeInferenceResponseIn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetSuccessTopic">ResetSuccessTopic</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetErrorTopic` <a name="ResetErrorTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetErrorTopic"></a>

```csharp
private void ResetErrorTopic()
```

##### `ResetIncludeInferenceResponseIn` <a name="ResetIncludeInferenceResponseIn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetIncludeInferenceResponseIn"></a>

```csharp
private void ResetIncludeInferenceResponseIn()
```

##### `ResetSuccessTopic` <a name="ResetSuccessTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.resetSuccessTopic"></a>

```csharp
private void ResetSuccessTopic()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.errorTopicInput">ErrorTopicInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.includeInferenceResponseInInput">IncludeInferenceResponseInInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.successTopicInput">SuccessTopicInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.errorTopic">ErrorTopic</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.includeInferenceResponseIn">IncludeInferenceResponseIn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.successTopic">SuccessTopic</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ErrorTopicInput`<sup>Optional</sup> <a name="ErrorTopicInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.errorTopicInput"></a>

```csharp
public string ErrorTopicInput { get; }
```

- *Type:* string

---

##### `IncludeInferenceResponseInInput`<sup>Optional</sup> <a name="IncludeInferenceResponseInInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.includeInferenceResponseInInput"></a>

```csharp
public string[] IncludeInferenceResponseInInput { get; }
```

- *Type:* string[]

---

##### `SuccessTopicInput`<sup>Optional</sup> <a name="SuccessTopicInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.successTopicInput"></a>

```csharp
public string SuccessTopicInput { get; }
```

- *Type:* string

---

##### `ErrorTopic`<sup>Required</sup> <a name="ErrorTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.errorTopic"></a>

```csharp
public string ErrorTopic { get; }
```

- *Type:* string

---

##### `IncludeInferenceResponseIn`<sup>Required</sup> <a name="IncludeInferenceResponseIn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.includeInferenceResponseIn"></a>

```csharp
public string[] IncludeInferenceResponseIn { get; }
```

- *Type:* string[]

---

##### `SuccessTopic`<sup>Required</sup> <a name="SuccessTopic" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.successTopic"></a>

```csharp
public string SuccessTopic { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a>

---


### SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference <a name="SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.putNotificationConfig">PutNotificationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetNotificationConfig">ResetNotificationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetS3FailurePath">ResetS3FailurePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetS3OutputPath">ResetS3OutputPath</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutNotificationConfig` <a name="PutNotificationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.putNotificationConfig"></a>

```csharp
private void PutNotificationConfig(SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.putNotificationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a>

---

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetKmsKeyId"></a>

```csharp
private void ResetKmsKeyId()
```

##### `ResetNotificationConfig` <a name="ResetNotificationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetNotificationConfig"></a>

```csharp
private void ResetNotificationConfig()
```

##### `ResetS3FailurePath` <a name="ResetS3FailurePath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetS3FailurePath"></a>

```csharp
private void ResetS3FailurePath()
```

##### `ResetS3OutputPath` <a name="ResetS3OutputPath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.resetS3OutputPath"></a>

```csharp
private void ResetS3OutputPath()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.notificationConfig">NotificationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.notificationConfigInput">NotificationConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3FailurePathInput">S3FailurePathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3OutputPathInput">S3OutputPathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3FailurePath">S3FailurePath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3OutputPath">S3OutputPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NotificationConfig`<sup>Required</sup> <a name="NotificationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.notificationConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference NotificationConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfigOutputReference</a>

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.kmsKeyIdInput"></a>

```csharp
public string KmsKeyIdInput { get; }
```

- *Type:* string

---

##### `NotificationConfigInput`<sup>Optional</sup> <a name="NotificationConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.notificationConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig NotificationConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigNotificationConfig</a>

---

##### `S3FailurePathInput`<sup>Optional</sup> <a name="S3FailurePathInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3FailurePathInput"></a>

```csharp
public string S3FailurePathInput { get; }
```

- *Type:* string

---

##### `S3OutputPathInput`<sup>Optional</sup> <a name="S3OutputPathInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3OutputPathInput"></a>

```csharp
public string S3OutputPathInput { get; }
```

- *Type:* string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; }
```

- *Type:* string

---

##### `S3FailurePath`<sup>Required</sup> <a name="S3FailurePath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3FailurePath"></a>

```csharp
public string S3FailurePath { get; }
```

- *Type:* string

---

##### `S3OutputPath`<sup>Required</sup> <a name="S3OutputPath" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.s3OutputPath"></a>

```csharp
public string S3OutputPath { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigOutputConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a>

---


### SagemakerEndpointConfigAsyncInferenceConfigOutputReference <a name="SagemakerEndpointConfigAsyncInferenceConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigAsyncInferenceConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putClientConfig">PutClientConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putOutputConfig">PutOutputConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resetClientConfig">ResetClientConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resetOutputConfig">ResetOutputConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutClientConfig` <a name="PutClientConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putClientConfig"></a>

```csharp
private void PutClientConfig(SagemakerEndpointConfigAsyncInferenceConfigClientConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putClientConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a>

---

##### `PutOutputConfig` <a name="PutOutputConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putOutputConfig"></a>

```csharp
private void PutOutputConfig(SagemakerEndpointConfigAsyncInferenceConfigOutputConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.putOutputConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a>

---

##### `ResetClientConfig` <a name="ResetClientConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resetClientConfig"></a>

```csharp
private void ResetClientConfig()
```

##### `ResetOutputConfig` <a name="ResetOutputConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.resetOutputConfig"></a>

```csharp
private void ResetOutputConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.clientConfig">ClientConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.outputConfig">OutputConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.clientConfigInput">ClientConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.outputConfigInput">OutputConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ClientConfig`<sup>Required</sup> <a name="ClientConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.clientConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference ClientConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigClientConfigOutputReference</a>

---

##### `OutputConfig`<sup>Required</sup> <a name="OutputConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.outputConfig"></a>

```csharp
public SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference OutputConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference">SagemakerEndpointConfigAsyncInferenceConfigOutputConfigOutputReference</a>

---

##### `ClientConfigInput`<sup>Optional</sup> <a name="ClientConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.clientConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigClientConfig ClientConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigClientConfig">SagemakerEndpointConfigAsyncInferenceConfigClientConfig</a>

---

##### `OutputConfigInput`<sup>Optional</sup> <a name="OutputConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.outputConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfigOutputConfig OutputConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputConfig">SagemakerEndpointConfigAsyncInferenceConfigOutputConfig</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigAsyncInferenceConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigAsyncInferenceConfig">SagemakerEndpointConfigAsyncInferenceConfig</a>

---


### SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference <a name="SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resetMaxCrossRegionPercentPerEndpoint">ResetMaxCrossRegionPercentPerEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resetMaxInvocationsPerSecondPerInstance">ResetMaxInvocationsPerSecondPerInstance</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxCrossRegionPercentPerEndpoint` <a name="ResetMaxCrossRegionPercentPerEndpoint" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resetMaxCrossRegionPercentPerEndpoint"></a>

```csharp
private void ResetMaxCrossRegionPercentPerEndpoint()
```

##### `ResetMaxInvocationsPerSecondPerInstance` <a name="ResetMaxInvocationsPerSecondPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.resetMaxInvocationsPerSecondPerInstance"></a>

```csharp
private void ResetMaxInvocationsPerSecondPerInstance()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxCrossRegionPercentPerEndpointInput">MaxCrossRegionPercentPerEndpointInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxInvocationsPerSecondPerInstanceInput">MaxInvocationsPerSecondPerInstanceInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxCrossRegionPercentPerEndpoint">MaxCrossRegionPercentPerEndpoint</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxInvocationsPerSecondPerInstance">MaxInvocationsPerSecondPerInstance</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `MaxCrossRegionPercentPerEndpointInput`<sup>Optional</sup> <a name="MaxCrossRegionPercentPerEndpointInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxCrossRegionPercentPerEndpointInput"></a>

```csharp
public double MaxCrossRegionPercentPerEndpointInput { get; }
```

- *Type:* double

---

##### `MaxInvocationsPerSecondPerInstanceInput`<sup>Optional</sup> <a name="MaxInvocationsPerSecondPerInstanceInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxInvocationsPerSecondPerInstanceInput"></a>

```csharp
public double MaxInvocationsPerSecondPerInstanceInput { get; }
```

- *Type:* double

---

##### `MaxCrossRegionPercentPerEndpoint`<sup>Required</sup> <a name="MaxCrossRegionPercentPerEndpoint" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxCrossRegionPercentPerEndpoint"></a>

```csharp
public double MaxCrossRegionPercentPerEndpoint { get; }
```

- *Type:* double

---

##### `MaxInvocationsPerSecondPerInstance`<sup>Required</sup> <a name="MaxInvocationsPerSecondPerInstance" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.maxInvocationsPerSecondPerInstance"></a>

```csharp
public double MaxInvocationsPerSecondPerInstance { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigCrossRegionTrafficConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigCrossRegionTrafficConfig">SagemakerEndpointConfigCrossRegionTrafficConfig</a>

---


### SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference <a name="SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resetCsvContentTypes">ResetCsvContentTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resetJsonContentTypes">ResetJsonContentTypes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCsvContentTypes` <a name="ResetCsvContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resetCsvContentTypes"></a>

```csharp
private void ResetCsvContentTypes()
```

##### `ResetJsonContentTypes` <a name="ResetJsonContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.resetJsonContentTypes"></a>

```csharp
private void ResetJsonContentTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.csvContentTypesInput">CsvContentTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.jsonContentTypesInput">JsonContentTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.csvContentTypes">CsvContentTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.jsonContentTypes">JsonContentTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CsvContentTypesInput`<sup>Optional</sup> <a name="CsvContentTypesInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.csvContentTypesInput"></a>

```csharp
public string[] CsvContentTypesInput { get; }
```

- *Type:* string[]

---

##### `JsonContentTypesInput`<sup>Optional</sup> <a name="JsonContentTypesInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.jsonContentTypesInput"></a>

```csharp
public string[] JsonContentTypesInput { get; }
```

- *Type:* string[]

---

##### `CsvContentTypes`<sup>Required</sup> <a name="CsvContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.csvContentTypes"></a>

```csharp
public string[] CsvContentTypes { get; }
```

- *Type:* string[]

---

##### `JsonContentTypes`<sup>Required</sup> <a name="JsonContentTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.jsonContentTypes"></a>

```csharp
public string[] JsonContentTypes { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a>

---


### SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList <a name="SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.get"></a>

```csharp
private SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]

---


### SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference <a name="SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.resetCaptureMode">ResetCaptureMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCaptureMode` <a name="ResetCaptureMode" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.resetCaptureMode"></a>

```csharp
private void ResetCaptureMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.captureModeInput">CaptureModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.captureMode">CaptureMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CaptureModeInput`<sup>Optional</sup> <a name="CaptureModeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.captureModeInput"></a>

```csharp
public string CaptureModeInput { get; }
```

- *Type:* string

---

##### `CaptureMode`<sup>Required</sup> <a name="CaptureMode" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.captureMode"></a>

```csharp
public string CaptureMode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>

---


### SagemakerEndpointConfigDataCaptureConfigOutputReference <a name="SagemakerEndpointConfigDataCaptureConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigDataCaptureConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureContentTypeHeader">PutCaptureContentTypeHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureOptions">PutCaptureOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetCaptureContentTypeHeader">ResetCaptureContentTypeHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetCaptureOptions">ResetCaptureOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetDestinationS3Uri">ResetDestinationS3Uri</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetEnableCapture">ResetEnableCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetInitialSamplingPercentage">ResetInitialSamplingPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCaptureContentTypeHeader` <a name="PutCaptureContentTypeHeader" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureContentTypeHeader"></a>

```csharp
private void PutCaptureContentTypeHeader(SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureContentTypeHeader.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a>

---

##### `PutCaptureOptions` <a name="PutCaptureOptions" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureOptions"></a>

```csharp
private void PutCaptureOptions(IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.putCaptureOptions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]

---

##### `ResetCaptureContentTypeHeader` <a name="ResetCaptureContentTypeHeader" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetCaptureContentTypeHeader"></a>

```csharp
private void ResetCaptureContentTypeHeader()
```

##### `ResetCaptureOptions` <a name="ResetCaptureOptions" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetCaptureOptions"></a>

```csharp
private void ResetCaptureOptions()
```

##### `ResetDestinationS3Uri` <a name="ResetDestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetDestinationS3Uri"></a>

```csharp
private void ResetDestinationS3Uri()
```

##### `ResetEnableCapture` <a name="ResetEnableCapture" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetEnableCapture"></a>

```csharp
private void ResetEnableCapture()
```

##### `ResetInitialSamplingPercentage` <a name="ResetInitialSamplingPercentage" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetInitialSamplingPercentage"></a>

```csharp
private void ResetInitialSamplingPercentage()
```

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.resetKmsKeyId"></a>

```csharp
private void ResetKmsKeyId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureContentTypeHeader">CaptureContentTypeHeader</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureOptions">CaptureOptions</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList">SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureContentTypeHeaderInput">CaptureContentTypeHeaderInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureOptionsInput">CaptureOptionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.destinationS3UriInput">DestinationS3UriInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.enableCaptureInput">EnableCaptureInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.initialSamplingPercentageInput">InitialSamplingPercentageInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.destinationS3Uri">DestinationS3Uri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.enableCapture">EnableCapture</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.initialSamplingPercentage">InitialSamplingPercentage</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CaptureContentTypeHeader`<sup>Required</sup> <a name="CaptureContentTypeHeader" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureContentTypeHeader"></a>

```csharp
public SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference CaptureContentTypeHeader { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeaderOutputReference</a>

---

##### `CaptureOptions`<sup>Required</sup> <a name="CaptureOptions" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureOptions"></a>

```csharp
public SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList CaptureOptions { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList">SagemakerEndpointConfigDataCaptureConfigCaptureOptionsList</a>

---

##### `CaptureContentTypeHeaderInput`<sup>Optional</sup> <a name="CaptureContentTypeHeaderInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureContentTypeHeaderInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader CaptureContentTypeHeaderInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader">SagemakerEndpointConfigDataCaptureConfigCaptureContentTypeHeader</a>

---

##### `CaptureOptionsInput`<sup>Optional</sup> <a name="CaptureOptionsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.captureOptionsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfigCaptureOptions[] CaptureOptionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigCaptureOptions">SagemakerEndpointConfigDataCaptureConfigCaptureOptions</a>[]

---

##### `DestinationS3UriInput`<sup>Optional</sup> <a name="DestinationS3UriInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.destinationS3UriInput"></a>

```csharp
public string DestinationS3UriInput { get; }
```

- *Type:* string

---

##### `EnableCaptureInput`<sup>Optional</sup> <a name="EnableCaptureInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.enableCaptureInput"></a>

```csharp
public bool|IResolvable EnableCaptureInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InitialSamplingPercentageInput`<sup>Optional</sup> <a name="InitialSamplingPercentageInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.initialSamplingPercentageInput"></a>

```csharp
public double InitialSamplingPercentageInput { get; }
```

- *Type:* double

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.kmsKeyIdInput"></a>

```csharp
public string KmsKeyIdInput { get; }
```

- *Type:* string

---

##### `DestinationS3Uri`<sup>Required</sup> <a name="DestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.destinationS3Uri"></a>

```csharp
public string DestinationS3Uri { get; }
```

- *Type:* string

---

##### `EnableCapture`<sup>Required</sup> <a name="EnableCapture" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.enableCapture"></a>

```csharp
public bool|IResolvable EnableCapture { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InitialSamplingPercentage`<sup>Required</sup> <a name="InitialSamplingPercentage" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.initialSamplingPercentage"></a>

```csharp
public double InitialSamplingPercentage { get; }
```

- *Type:* double

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigDataCaptureConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigDataCaptureConfig">SagemakerEndpointConfigDataCaptureConfig</a>

---


### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetContentTemplate">ResetContentTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeatureHeaders">ResetFeatureHeaders</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeaturesAttribute">ResetFeaturesAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeatureTypes">ResetFeatureTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelAttribute">ResetLabelAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelHeaders">ResetLabelHeaders</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelIndex">ResetLabelIndex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetMaxPayloadInMb">ResetMaxPayloadInMb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetMaxRecordCount">ResetMaxRecordCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetProbabilityAttribute">ResetProbabilityAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetProbabilityIndex">ResetProbabilityIndex</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetContentTemplate` <a name="ResetContentTemplate" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetContentTemplate"></a>

```csharp
private void ResetContentTemplate()
```

##### `ResetFeatureHeaders` <a name="ResetFeatureHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeatureHeaders"></a>

```csharp
private void ResetFeatureHeaders()
```

##### `ResetFeaturesAttribute` <a name="ResetFeaturesAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeaturesAttribute"></a>

```csharp
private void ResetFeaturesAttribute()
```

##### `ResetFeatureTypes` <a name="ResetFeatureTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetFeatureTypes"></a>

```csharp
private void ResetFeatureTypes()
```

##### `ResetLabelAttribute` <a name="ResetLabelAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelAttribute"></a>

```csharp
private void ResetLabelAttribute()
```

##### `ResetLabelHeaders` <a name="ResetLabelHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelHeaders"></a>

```csharp
private void ResetLabelHeaders()
```

##### `ResetLabelIndex` <a name="ResetLabelIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetLabelIndex"></a>

```csharp
private void ResetLabelIndex()
```

##### `ResetMaxPayloadInMb` <a name="ResetMaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetMaxPayloadInMb"></a>

```csharp
private void ResetMaxPayloadInMb()
```

##### `ResetMaxRecordCount` <a name="ResetMaxRecordCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetMaxRecordCount"></a>

```csharp
private void ResetMaxRecordCount()
```

##### `ResetProbabilityAttribute` <a name="ResetProbabilityAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetProbabilityAttribute"></a>

```csharp
private void ResetProbabilityAttribute()
```

##### `ResetProbabilityIndex` <a name="ResetProbabilityIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.resetProbabilityIndex"></a>

```csharp
private void ResetProbabilityIndex()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.contentTemplateInput">ContentTemplateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureHeadersInput">FeatureHeadersInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featuresAttributeInput">FeaturesAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureTypesInput">FeatureTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelAttributeInput">LabelAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelHeadersInput">LabelHeadersInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelIndexInput">LabelIndexInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxPayloadInMbInput">MaxPayloadInMbInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxRecordCountInput">MaxRecordCountInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityAttributeInput">ProbabilityAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityIndexInput">ProbabilityIndexInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.contentTemplate">ContentTemplate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureHeaders">FeatureHeaders</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featuresAttribute">FeaturesAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureTypes">FeatureTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelAttribute">LabelAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelHeaders">LabelHeaders</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelIndex">LabelIndex</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxPayloadInMb">MaxPayloadInMb</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxRecordCount">MaxRecordCount</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityAttribute">ProbabilityAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityIndex">ProbabilityIndex</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ContentTemplateInput`<sup>Optional</sup> <a name="ContentTemplateInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.contentTemplateInput"></a>

```csharp
public string ContentTemplateInput { get; }
```

- *Type:* string

---

##### `FeatureHeadersInput`<sup>Optional</sup> <a name="FeatureHeadersInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureHeadersInput"></a>

```csharp
public string[] FeatureHeadersInput { get; }
```

- *Type:* string[]

---

##### `FeaturesAttributeInput`<sup>Optional</sup> <a name="FeaturesAttributeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featuresAttributeInput"></a>

```csharp
public string FeaturesAttributeInput { get; }
```

- *Type:* string

---

##### `FeatureTypesInput`<sup>Optional</sup> <a name="FeatureTypesInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureTypesInput"></a>

```csharp
public string[] FeatureTypesInput { get; }
```

- *Type:* string[]

---

##### `LabelAttributeInput`<sup>Optional</sup> <a name="LabelAttributeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelAttributeInput"></a>

```csharp
public string LabelAttributeInput { get; }
```

- *Type:* string

---

##### `LabelHeadersInput`<sup>Optional</sup> <a name="LabelHeadersInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelHeadersInput"></a>

```csharp
public string[] LabelHeadersInput { get; }
```

- *Type:* string[]

---

##### `LabelIndexInput`<sup>Optional</sup> <a name="LabelIndexInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelIndexInput"></a>

```csharp
public double LabelIndexInput { get; }
```

- *Type:* double

---

##### `MaxPayloadInMbInput`<sup>Optional</sup> <a name="MaxPayloadInMbInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxPayloadInMbInput"></a>

```csharp
public double MaxPayloadInMbInput { get; }
```

- *Type:* double

---

##### `MaxRecordCountInput`<sup>Optional</sup> <a name="MaxRecordCountInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxRecordCountInput"></a>

```csharp
public double MaxRecordCountInput { get; }
```

- *Type:* double

---

##### `ProbabilityAttributeInput`<sup>Optional</sup> <a name="ProbabilityAttributeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityAttributeInput"></a>

```csharp
public string ProbabilityAttributeInput { get; }
```

- *Type:* string

---

##### `ProbabilityIndexInput`<sup>Optional</sup> <a name="ProbabilityIndexInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityIndexInput"></a>

```csharp
public double ProbabilityIndexInput { get; }
```

- *Type:* double

---

##### `ContentTemplate`<sup>Required</sup> <a name="ContentTemplate" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.contentTemplate"></a>

```csharp
public string ContentTemplate { get; }
```

- *Type:* string

---

##### `FeatureHeaders`<sup>Required</sup> <a name="FeatureHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureHeaders"></a>

```csharp
public string[] FeatureHeaders { get; }
```

- *Type:* string[]

---

##### `FeaturesAttribute`<sup>Required</sup> <a name="FeaturesAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featuresAttribute"></a>

```csharp
public string FeaturesAttribute { get; }
```

- *Type:* string

---

##### `FeatureTypes`<sup>Required</sup> <a name="FeatureTypes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.featureTypes"></a>

```csharp
public string[] FeatureTypes { get; }
```

- *Type:* string[]

---

##### `LabelAttribute`<sup>Required</sup> <a name="LabelAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelAttribute"></a>

```csharp
public string LabelAttribute { get; }
```

- *Type:* string

---

##### `LabelHeaders`<sup>Required</sup> <a name="LabelHeaders" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelHeaders"></a>

```csharp
public string[] LabelHeaders { get; }
```

- *Type:* string[]

---

##### `LabelIndex`<sup>Required</sup> <a name="LabelIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.labelIndex"></a>

```csharp
public double LabelIndex { get; }
```

- *Type:* double

---

##### `MaxPayloadInMb`<sup>Required</sup> <a name="MaxPayloadInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxPayloadInMb"></a>

```csharp
public double MaxPayloadInMb { get; }
```

- *Type:* double

---

##### `MaxRecordCount`<sup>Required</sup> <a name="MaxRecordCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.maxRecordCount"></a>

```csharp
public double MaxRecordCount { get; }
```

- *Type:* double

---

##### `ProbabilityAttribute`<sup>Required</sup> <a name="ProbabilityAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityAttribute"></a>

```csharp
public string ProbabilityAttribute { get; }
```

- *Type:* string

---

##### `ProbabilityIndex`<sup>Required</sup> <a name="ProbabilityIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.probabilityIndex"></a>

```csharp
public double ProbabilityIndex { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a>

---


### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putInferenceConfig">PutInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putShapConfig">PutShapConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetEnableExplanations">ResetEnableExplanations</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetInferenceConfig">ResetInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetShapConfig">ResetShapConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutInferenceConfig` <a name="PutInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putInferenceConfig"></a>

```csharp
private void PutInferenceConfig(SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putInferenceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a>

---

##### `PutShapConfig` <a name="PutShapConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putShapConfig"></a>

```csharp
private void PutShapConfig(SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.putShapConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a>

---

##### `ResetEnableExplanations` <a name="ResetEnableExplanations" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetEnableExplanations"></a>

```csharp
private void ResetEnableExplanations()
```

##### `ResetInferenceConfig` <a name="ResetInferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetInferenceConfig"></a>

```csharp
private void ResetInferenceConfig()
```

##### `ResetShapConfig` <a name="ResetShapConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.resetShapConfig"></a>

```csharp
private void ResetShapConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.inferenceConfig">InferenceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.shapConfig">ShapConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.enableExplanationsInput">EnableExplanationsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.inferenceConfigInput">InferenceConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.shapConfigInput">ShapConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.enableExplanations">EnableExplanations</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InferenceConfig`<sup>Required</sup> <a name="InferenceConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.inferenceConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference InferenceConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfigOutputReference</a>

---

##### `ShapConfig`<sup>Required</sup> <a name="ShapConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.shapConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference ShapConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference</a>

---

##### `EnableExplanationsInput`<sup>Optional</sup> <a name="EnableExplanationsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.enableExplanationsInput"></a>

```csharp
public string EnableExplanationsInput { get; }
```

- *Type:* string

---

##### `InferenceConfigInput`<sup>Optional</sup> <a name="InferenceConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.inferenceConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig InferenceConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigInferenceConfig</a>

---

##### `ShapConfigInput`<sup>Optional</sup> <a name="ShapConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.shapConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig ShapConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a>

---

##### `EnableExplanations`<sup>Required</sup> <a name="EnableExplanations" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.enableExplanations"></a>

```csharp
public string EnableExplanations { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a>

---


### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putShapBaselineConfig">PutShapBaselineConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putTextConfig">PutTextConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetNumberOfSamples">ResetNumberOfSamples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetSeed">ResetSeed</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetShapBaselineConfig">ResetShapBaselineConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetTextConfig">ResetTextConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetUseLogit">ResetUseLogit</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutShapBaselineConfig` <a name="PutShapBaselineConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putShapBaselineConfig"></a>

```csharp
private void PutShapBaselineConfig(SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putShapBaselineConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a>

---

##### `PutTextConfig` <a name="PutTextConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putTextConfig"></a>

```csharp
private void PutTextConfig(SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.putTextConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a>

---

##### `ResetNumberOfSamples` <a name="ResetNumberOfSamples" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetNumberOfSamples"></a>

```csharp
private void ResetNumberOfSamples()
```

##### `ResetSeed` <a name="ResetSeed" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetSeed"></a>

```csharp
private void ResetSeed()
```

##### `ResetShapBaselineConfig` <a name="ResetShapBaselineConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetShapBaselineConfig"></a>

```csharp
private void ResetShapBaselineConfig()
```

##### `ResetTextConfig` <a name="ResetTextConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetTextConfig"></a>

```csharp
private void ResetTextConfig()
```

##### `ResetUseLogit` <a name="ResetUseLogit" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.resetUseLogit"></a>

```csharp
private void ResetUseLogit()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.shapBaselineConfig">ShapBaselineConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.textConfig">TextConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.numberOfSamplesInput">NumberOfSamplesInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.seedInput">SeedInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.shapBaselineConfigInput">ShapBaselineConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.textConfigInput">TextConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.useLogitInput">UseLogitInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.numberOfSamples">NumberOfSamples</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.seed">Seed</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.useLogit">UseLogit</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ShapBaselineConfig`<sup>Required</sup> <a name="ShapBaselineConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.shapBaselineConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference ShapBaselineConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference</a>

---

##### `TextConfig`<sup>Required</sup> <a name="TextConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.textConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference TextConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference</a>

---

##### `NumberOfSamplesInput`<sup>Optional</sup> <a name="NumberOfSamplesInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.numberOfSamplesInput"></a>

```csharp
public double NumberOfSamplesInput { get; }
```

- *Type:* double

---

##### `SeedInput`<sup>Optional</sup> <a name="SeedInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.seedInput"></a>

```csharp
public double SeedInput { get; }
```

- *Type:* double

---

##### `ShapBaselineConfigInput`<sup>Optional</sup> <a name="ShapBaselineConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.shapBaselineConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig ShapBaselineConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a>

---

##### `TextConfigInput`<sup>Optional</sup> <a name="TextConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.textConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig TextConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a>

---

##### `UseLogitInput`<sup>Optional</sup> <a name="UseLogitInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.useLogitInput"></a>

```csharp
public bool|IResolvable UseLogitInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `NumberOfSamples`<sup>Required</sup> <a name="NumberOfSamples" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.numberOfSamples"></a>

```csharp
public double NumberOfSamples { get; }
```

- *Type:* double

---

##### `Seed`<sup>Required</sup> <a name="Seed" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.seed"></a>

```csharp
public double Seed { get; }
```

- *Type:* double

---

##### `UseLogit`<sup>Required</sup> <a name="UseLogit" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.useLogit"></a>

```csharp
public bool|IResolvable UseLogit { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfig</a>

---


### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetMimeType">ResetMimeType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetShapBaseline">ResetShapBaseline</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetShapBaselineUri">ResetShapBaselineUri</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMimeType` <a name="ResetMimeType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetMimeType"></a>

```csharp
private void ResetMimeType()
```

##### `ResetShapBaseline` <a name="ResetShapBaseline" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetShapBaseline"></a>

```csharp
private void ResetShapBaseline()
```

##### `ResetShapBaselineUri` <a name="ResetShapBaselineUri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.resetShapBaselineUri"></a>

```csharp
private void ResetShapBaselineUri()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.mimeTypeInput">MimeTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineInput">ShapBaselineInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineUriInput">ShapBaselineUriInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.mimeType">MimeType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaseline">ShapBaseline</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineUri">ShapBaselineUri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `MimeTypeInput`<sup>Optional</sup> <a name="MimeTypeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.mimeTypeInput"></a>

```csharp
public string MimeTypeInput { get; }
```

- *Type:* string

---

##### `ShapBaselineInput`<sup>Optional</sup> <a name="ShapBaselineInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineInput"></a>

```csharp
public string ShapBaselineInput { get; }
```

- *Type:* string

---

##### `ShapBaselineUriInput`<sup>Optional</sup> <a name="ShapBaselineUriInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineUriInput"></a>

```csharp
public string ShapBaselineUriInput { get; }
```

- *Type:* string

---

##### `MimeType`<sup>Required</sup> <a name="MimeType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.mimeType"></a>

```csharp
public string MimeType { get; }
```

- *Type:* string

---

##### `ShapBaseline`<sup>Required</sup> <a name="ShapBaseline" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaseline"></a>

```csharp
public string ShapBaseline { get; }
```

- *Type:* string

---

##### `ShapBaselineUri`<sup>Required</sup> <a name="ShapBaselineUri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.shapBaselineUri"></a>

```csharp
public string ShapBaselineUri { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigShapBaselineConfig</a>

---


### SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resetGranularity">ResetGranularity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resetLanguage">ResetLanguage</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetGranularity` <a name="ResetGranularity" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resetGranularity"></a>

```csharp
private void ResetGranularity()
```

##### `ResetLanguage` <a name="ResetLanguage" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.resetLanguage"></a>

```csharp
private void ResetLanguage()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.granularityInput">GranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.languageInput">LanguageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.granularity">Granularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.language">Language</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `GranularityInput`<sup>Optional</sup> <a name="GranularityInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.granularityInput"></a>

```csharp
public string GranularityInput { get; }
```

- *Type:* string

---

##### `LanguageInput`<sup>Optional</sup> <a name="LanguageInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.languageInput"></a>

```csharp
public string LanguageInput { get; }
```

- *Type:* string

---

##### `Granularity`<sup>Required</sup> <a name="Granularity" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.granularity"></a>

```csharp
public string Granularity { get; }
```

- *Type:* string

---

##### `Language`<sup>Required</sup> <a name="Language" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.language"></a>

```csharp
public string Language { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigShapConfigTextConfig</a>

---


### SagemakerEndpointConfigExplainerConfigOutputReference <a name="SagemakerEndpointConfigExplainerConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigExplainerConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.putClarifyExplainerConfig">PutClarifyExplainerConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.resetClarifyExplainerConfig">ResetClarifyExplainerConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutClarifyExplainerConfig` <a name="PutClarifyExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.putClarifyExplainerConfig"></a>

```csharp
private void PutClarifyExplainerConfig(SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.putClarifyExplainerConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a>

---

##### `ResetClarifyExplainerConfig` <a name="ResetClarifyExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.resetClarifyExplainerConfig"></a>

```csharp
private void ResetClarifyExplainerConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.clarifyExplainerConfig">ClarifyExplainerConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.clarifyExplainerConfigInput">ClarifyExplainerConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ClarifyExplainerConfig`<sup>Required</sup> <a name="ClarifyExplainerConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.clarifyExplainerConfig"></a>

```csharp
public SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference ClarifyExplainerConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfigOutputReference</a>

---

##### `ClarifyExplainerConfigInput`<sup>Optional</sup> <a name="ClarifyExplainerConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.clarifyExplainerConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig ClarifyExplainerConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig">SagemakerEndpointConfigExplainerConfigClarifyExplainerConfig</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigExplainerConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigExplainerConfig">SagemakerEndpointConfigExplainerConfig</a>

---


### SagemakerEndpointConfigMetricsConfigOutputReference <a name="SagemakerEndpointConfigMetricsConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigMetricsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetEnableDetailedObservability">ResetEnableDetailedObservability</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetEnableEnhancedMetrics">ResetEnableEnhancedMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetMetricPublishFrequencyInSeconds">ResetMetricPublishFrequencyInSeconds</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnableDetailedObservability` <a name="ResetEnableDetailedObservability" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetEnableDetailedObservability"></a>

```csharp
private void ResetEnableDetailedObservability()
```

##### `ResetEnableEnhancedMetrics` <a name="ResetEnableEnhancedMetrics" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetEnableEnhancedMetrics"></a>

```csharp
private void ResetEnableEnhancedMetrics()
```

##### `ResetMetricPublishFrequencyInSeconds` <a name="ResetMetricPublishFrequencyInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.resetMetricPublishFrequencyInSeconds"></a>

```csharp
private void ResetMetricPublishFrequencyInSeconds()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableDetailedObservabilityInput">EnableDetailedObservabilityInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableEnhancedMetricsInput">EnableEnhancedMetricsInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.metricPublishFrequencyInSecondsInput">MetricPublishFrequencyInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableDetailedObservability">EnableDetailedObservability</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableEnhancedMetrics">EnableEnhancedMetrics</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.metricPublishFrequencyInSeconds">MetricPublishFrequencyInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `EnableDetailedObservabilityInput`<sup>Optional</sup> <a name="EnableDetailedObservabilityInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableDetailedObservabilityInput"></a>

```csharp
public bool|IResolvable EnableDetailedObservabilityInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EnableEnhancedMetricsInput`<sup>Optional</sup> <a name="EnableEnhancedMetricsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableEnhancedMetricsInput"></a>

```csharp
public bool|IResolvable EnableEnhancedMetricsInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MetricPublishFrequencyInSecondsInput`<sup>Optional</sup> <a name="MetricPublishFrequencyInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.metricPublishFrequencyInSecondsInput"></a>

```csharp
public double MetricPublishFrequencyInSecondsInput { get; }
```

- *Type:* double

---

##### `EnableDetailedObservability`<sup>Required</sup> <a name="EnableDetailedObservability" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableDetailedObservability"></a>

```csharp
public bool|IResolvable EnableDetailedObservability { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EnableEnhancedMetrics`<sup>Required</sup> <a name="EnableEnhancedMetrics" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.enableEnhancedMetrics"></a>

```csharp
public bool|IResolvable EnableEnhancedMetrics { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MetricPublishFrequencyInSeconds`<sup>Required</sup> <a name="MetricPublishFrequencyInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.metricPublishFrequencyInSeconds"></a>

```csharp
public double MetricPublishFrequencyInSeconds { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigMetricsConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigMetricsConfig">SagemakerEndpointConfigMetricsConfig</a>

---


### SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference <a name="SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resetCapacityReservationPreference">ResetCapacityReservationPreference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resetMlReservationArn">ResetMlReservationArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCapacityReservationPreference` <a name="ResetCapacityReservationPreference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resetCapacityReservationPreference"></a>

```csharp
private void ResetCapacityReservationPreference()
```

##### `ResetMlReservationArn` <a name="ResetMlReservationArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.resetMlReservationArn"></a>

```csharp
private void ResetMlReservationArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.capacityReservationPreferenceInput">CapacityReservationPreferenceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.mlReservationArnInput">MlReservationArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.capacityReservationPreference">CapacityReservationPreference</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.mlReservationArn">MlReservationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CapacityReservationPreferenceInput`<sup>Optional</sup> <a name="CapacityReservationPreferenceInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.capacityReservationPreferenceInput"></a>

```csharp
public string CapacityReservationPreferenceInput { get; }
```

- *Type:* string

---

##### `MlReservationArnInput`<sup>Optional</sup> <a name="MlReservationArnInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.mlReservationArnInput"></a>

```csharp
public string MlReservationArnInput { get; }
```

- *Type:* string

---

##### `CapacityReservationPreference`<sup>Required</sup> <a name="CapacityReservationPreference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.capacityReservationPreference"></a>

```csharp
public string CapacityReservationPreference { get; }
```

- *Type:* string

---

##### `MlReservationArn`<sup>Required</sup> <a name="MlReservationArn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.mlReservationArn"></a>

```csharp
public string MlReservationArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsCapacityReservationConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a>

---


### SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference <a name="SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resetDestinationS3Uri">ResetDestinationS3Uri</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resetKmsKeyId">ResetKmsKeyId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDestinationS3Uri` <a name="ResetDestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resetDestinationS3Uri"></a>

```csharp
private void ResetDestinationS3Uri()
```

##### `ResetKmsKeyId` <a name="ResetKmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.resetKmsKeyId"></a>

```csharp
private void ResetKmsKeyId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.destinationS3UriInput">DestinationS3UriInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.kmsKeyIdInput">KmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.destinationS3Uri">DestinationS3Uri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DestinationS3UriInput`<sup>Optional</sup> <a name="DestinationS3UriInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.destinationS3UriInput"></a>

```csharp
public string DestinationS3UriInput { get; }
```

- *Type:* string

---

##### `KmsKeyIdInput`<sup>Optional</sup> <a name="KmsKeyIdInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.kmsKeyIdInput"></a>

```csharp
public string KmsKeyIdInput { get; }
```

- *Type:* string

---

##### `DestinationS3Uri`<sup>Required</sup> <a name="DestinationS3Uri" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.destinationS3Uri"></a>

```csharp
public string DestinationS3Uri { get; }
```

- *Type:* string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsCoreDumpConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a>

---


### SagemakerEndpointConfigProductionVariantsInstancePoolsList <a name="SagemakerEndpointConfigProductionVariantsInstancePoolsList" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsInstancePoolsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.get"></a>

```csharp
private SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]

---


### SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference <a name="SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetInstanceType">ResetInstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetModelNameOverride">ResetModelNameOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetPriority">ResetPriority</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetInstanceType` <a name="ResetInstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetInstanceType"></a>

```csharp
private void ResetInstanceType()
```

##### `ResetModelNameOverride` <a name="ResetModelNameOverride" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetModelNameOverride"></a>

```csharp
private void ResetModelNameOverride()
```

##### `ResetPriority` <a name="ResetPriority" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.resetPriority"></a>

```csharp
private void ResetPriority()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.instanceTypeInput">InstanceTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.modelNameOverrideInput">ModelNameOverrideInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.priorityInput">PriorityInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.instanceType">InstanceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.modelNameOverride">ModelNameOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.priority">Priority</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InstanceTypeInput`<sup>Optional</sup> <a name="InstanceTypeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.instanceTypeInput"></a>

```csharp
public string InstanceTypeInput { get; }
```

- *Type:* string

---

##### `ModelNameOverrideInput`<sup>Optional</sup> <a name="ModelNameOverrideInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.modelNameOverrideInput"></a>

```csharp
public string ModelNameOverrideInput { get; }
```

- *Type:* string

---

##### `PriorityInput`<sup>Optional</sup> <a name="PriorityInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.priorityInput"></a>

```csharp
public double PriorityInput { get; }
```

- *Type:* double

---

##### `InstanceType`<sup>Required</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.instanceType"></a>

```csharp
public string InstanceType { get; }
```

- *Type:* string

---

##### `ModelNameOverride`<sup>Required</sup> <a name="ModelNameOverride" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.modelNameOverride"></a>

```csharp
public string ModelNameOverride { get; }
```

- *Type:* string

---

##### `Priority`<sup>Required</sup> <a name="Priority" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.priority"></a>

```csharp
public double Priority { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>

---


### SagemakerEndpointConfigProductionVariantsList <a name="SagemakerEndpointConfigProductionVariantsList" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.get"></a>

```csharp
private SagemakerEndpointConfigProductionVariantsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsList.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariants[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>[]

---


### SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference <a name="SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.putScaleInPolicy">PutScaleInPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetMaxInstanceCount">ResetMaxInstanceCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetMinInstanceCount">ResetMinInstanceCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetScaleInPolicy">ResetScaleInPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutScaleInPolicy` <a name="PutScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.putScaleInPolicy"></a>

```csharp
private void PutScaleInPolicy(SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.putScaleInPolicy.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a>

---

##### `ResetMaxInstanceCount` <a name="ResetMaxInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetMaxInstanceCount"></a>

```csharp
private void ResetMaxInstanceCount()
```

##### `ResetMinInstanceCount` <a name="ResetMinInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetMinInstanceCount"></a>

```csharp
private void ResetMinInstanceCount()
```

##### `ResetScaleInPolicy` <a name="ResetScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetScaleInPolicy"></a>

```csharp
private void ResetScaleInPolicy()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.scaleInPolicy">ScaleInPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.maxInstanceCountInput">MaxInstanceCountInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.minInstanceCountInput">MinInstanceCountInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.scaleInPolicyInput">ScaleInPolicyInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.maxInstanceCount">MaxInstanceCount</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.minInstanceCount">MinInstanceCount</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ScaleInPolicy`<sup>Required</sup> <a name="ScaleInPolicy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.scaleInPolicy"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference ScaleInPolicy { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference</a>

---

##### `MaxInstanceCountInput`<sup>Optional</sup> <a name="MaxInstanceCountInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.maxInstanceCountInput"></a>

```csharp
public double MaxInstanceCountInput { get; }
```

- *Type:* double

---

##### `MinInstanceCountInput`<sup>Optional</sup> <a name="MinInstanceCountInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.minInstanceCountInput"></a>

```csharp
public double MinInstanceCountInput { get; }
```

- *Type:* double

---

##### `ScaleInPolicyInput`<sup>Optional</sup> <a name="ScaleInPolicyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.scaleInPolicyInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy ScaleInPolicyInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a>

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `MaxInstanceCount`<sup>Required</sup> <a name="MaxInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.maxInstanceCount"></a>

```csharp
public double MaxInstanceCount { get; }
```

- *Type:* double

---

##### `MinInstanceCount`<sup>Required</sup> <a name="MinInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.minInstanceCount"></a>

```csharp
public double MinInstanceCount { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsManagedInstanceScaling InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a>

---


### SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference <a name="SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetCooldownInMinutes">ResetCooldownInMinutes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetMaximumStepSize">ResetMaximumStepSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetStrategy">ResetStrategy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCooldownInMinutes` <a name="ResetCooldownInMinutes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetCooldownInMinutes"></a>

```csharp
private void ResetCooldownInMinutes()
```

##### `ResetMaximumStepSize` <a name="ResetMaximumStepSize" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetMaximumStepSize"></a>

```csharp
private void ResetMaximumStepSize()
```

##### `ResetStrategy` <a name="ResetStrategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.resetStrategy"></a>

```csharp
private void ResetStrategy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.cooldownInMinutesInput">CooldownInMinutesInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.maximumStepSizeInput">MaximumStepSizeInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.strategyInput">StrategyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.cooldownInMinutes">CooldownInMinutes</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.maximumStepSize">MaximumStepSize</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.strategy">Strategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CooldownInMinutesInput`<sup>Optional</sup> <a name="CooldownInMinutesInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.cooldownInMinutesInput"></a>

```csharp
public double CooldownInMinutesInput { get; }
```

- *Type:* double

---

##### `MaximumStepSizeInput`<sup>Optional</sup> <a name="MaximumStepSizeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.maximumStepSizeInput"></a>

```csharp
public double MaximumStepSizeInput { get; }
```

- *Type:* double

---

##### `StrategyInput`<sup>Optional</sup> <a name="StrategyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.strategyInput"></a>

```csharp
public string StrategyInput { get; }
```

- *Type:* string

---

##### `CooldownInMinutes`<sup>Required</sup> <a name="CooldownInMinutes" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.cooldownInMinutes"></a>

```csharp
public double CooldownInMinutes { get; }
```

- *Type:* double

---

##### `MaximumStepSize`<sup>Required</sup> <a name="MaximumStepSize" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.maximumStepSize"></a>

```csharp
public double MaximumStepSize { get; }
```

- *Type:* double

---

##### `Strategy`<sup>Required</sup> <a name="Strategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.strategy"></a>

```csharp
public string Strategy { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicyOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingScaleInPolicy</a>

---


### SagemakerEndpointConfigProductionVariantsOutputReference <a name="SagemakerEndpointConfigProductionVariantsOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCapacityReservationConfig">PutCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCoreDumpConfig">PutCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putInstancePools">PutInstancePools</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putManagedInstanceScaling">PutManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putRoutingConfig">PutRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putServerlessConfig">PutServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetCapacityReservationConfig">ResetCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetContainerStartupHealthCheckTimeoutInSeconds">ResetContainerStartupHealthCheckTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetCoreDumpConfig">ResetCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetEnableSsmAccess">ResetEnableSsmAccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInferenceAmiVersion">ResetInferenceAmiVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInitialInstanceCount">ResetInitialInstanceCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInitialVariantWeight">ResetInitialVariantWeight</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInstancePools">ResetInstancePools</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInstanceType">ResetInstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetManagedInstanceScaling">ResetManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetModelDataDownloadTimeoutInSeconds">ResetModelDataDownloadTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetModelName">ResetModelName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetRoutingConfig">ResetRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetServerlessConfig">ResetServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetVariantInstanceProvisionTimeoutInSeconds">ResetVariantInstanceProvisionTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetVolumeSizeInGb">ResetVolumeSizeInGb</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCapacityReservationConfig` <a name="PutCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCapacityReservationConfig"></a>

```csharp
private void PutCapacityReservationConfig(SagemakerEndpointConfigProductionVariantsCapacityReservationConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCapacityReservationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a>

---

##### `PutCoreDumpConfig` <a name="PutCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCoreDumpConfig"></a>

```csharp
private void PutCoreDumpConfig(SagemakerEndpointConfigProductionVariantsCoreDumpConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putCoreDumpConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a>

---

##### `PutInstancePools` <a name="PutInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putInstancePools"></a>

```csharp
private void PutInstancePools(IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putInstancePools.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]

---

##### `PutManagedInstanceScaling` <a name="PutManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putManagedInstanceScaling"></a>

```csharp
private void PutManagedInstanceScaling(SagemakerEndpointConfigProductionVariantsManagedInstanceScaling Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putManagedInstanceScaling.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a>

---

##### `PutRoutingConfig` <a name="PutRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putRoutingConfig"></a>

```csharp
private void PutRoutingConfig(SagemakerEndpointConfigProductionVariantsRoutingConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putRoutingConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a>

---

##### `PutServerlessConfig` <a name="PutServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putServerlessConfig"></a>

```csharp
private void PutServerlessConfig(SagemakerEndpointConfigProductionVariantsServerlessConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.putServerlessConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a>

---

##### `ResetCapacityReservationConfig` <a name="ResetCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetCapacityReservationConfig"></a>

```csharp
private void ResetCapacityReservationConfig()
```

##### `ResetContainerStartupHealthCheckTimeoutInSeconds` <a name="ResetContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetContainerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
private void ResetContainerStartupHealthCheckTimeoutInSeconds()
```

##### `ResetCoreDumpConfig` <a name="ResetCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetCoreDumpConfig"></a>

```csharp
private void ResetCoreDumpConfig()
```

##### `ResetEnableSsmAccess` <a name="ResetEnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetEnableSsmAccess"></a>

```csharp
private void ResetEnableSsmAccess()
```

##### `ResetInferenceAmiVersion` <a name="ResetInferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInferenceAmiVersion"></a>

```csharp
private void ResetInferenceAmiVersion()
```

##### `ResetInitialInstanceCount` <a name="ResetInitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInitialInstanceCount"></a>

```csharp
private void ResetInitialInstanceCount()
```

##### `ResetInitialVariantWeight` <a name="ResetInitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInitialVariantWeight"></a>

```csharp
private void ResetInitialVariantWeight()
```

##### `ResetInstancePools` <a name="ResetInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInstancePools"></a>

```csharp
private void ResetInstancePools()
```

##### `ResetInstanceType` <a name="ResetInstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetInstanceType"></a>

```csharp
private void ResetInstanceType()
```

##### `ResetManagedInstanceScaling` <a name="ResetManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetManagedInstanceScaling"></a>

```csharp
private void ResetManagedInstanceScaling()
```

##### `ResetModelDataDownloadTimeoutInSeconds` <a name="ResetModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetModelDataDownloadTimeoutInSeconds"></a>

```csharp
private void ResetModelDataDownloadTimeoutInSeconds()
```

##### `ResetModelName` <a name="ResetModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetModelName"></a>

```csharp
private void ResetModelName()
```

##### `ResetRoutingConfig` <a name="ResetRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetRoutingConfig"></a>

```csharp
private void ResetRoutingConfig()
```

##### `ResetServerlessConfig` <a name="ResetServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetServerlessConfig"></a>

```csharp
private void ResetServerlessConfig()
```

##### `ResetVariantInstanceProvisionTimeoutInSeconds` <a name="ResetVariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetVariantInstanceProvisionTimeoutInSeconds"></a>

```csharp
private void ResetVariantInstanceProvisionTimeoutInSeconds()
```

##### `ResetVolumeSizeInGb` <a name="ResetVolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.resetVolumeSizeInGb"></a>

```csharp
private void ResetVolumeSizeInGb()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.capacityReservationConfig">CapacityReservationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference">SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.coreDumpConfig">CoreDumpConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference">SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instancePools">InstancePools</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList">SagemakerEndpointConfigProductionVariantsInstancePoolsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.managedInstanceScaling">ManagedInstanceScaling</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.routingConfig">RoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.serverlessConfig">ServerlessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference">SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.capacityReservationConfigInput">CapacityReservationConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSecondsInput">ContainerStartupHealthCheckTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.coreDumpConfigInput">CoreDumpConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.enableSsmAccessInput">EnableSsmAccessInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.inferenceAmiVersionInput">InferenceAmiVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialInstanceCountInput">InitialInstanceCountInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialVariantWeightInput">InitialVariantWeightInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instancePoolsInput">InstancePoolsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instanceTypeInput">InstanceTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.managedInstanceScalingInput">ManagedInstanceScalingInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSecondsInput">ModelDataDownloadTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelNameInput">ModelNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.routingConfigInput">RoutingConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.serverlessConfigInput">ServerlessConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSecondsInput">VariantInstanceProvisionTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantNameInput">VariantNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.volumeSizeInGbInput">VolumeSizeInGbInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSeconds">ContainerStartupHealthCheckTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.enableSsmAccess">EnableSsmAccess</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.inferenceAmiVersion">InferenceAmiVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialInstanceCount">InitialInstanceCount</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialVariantWeight">InitialVariantWeight</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instanceType">InstanceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSeconds">ModelDataDownloadTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelName">ModelName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSeconds">VariantInstanceProvisionTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantName">VariantName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.volumeSizeInGb">VolumeSizeInGb</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CapacityReservationConfig`<sup>Required</sup> <a name="CapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.capacityReservationConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference CapacityReservationConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference">SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference</a>

---

##### `CoreDumpConfig`<sup>Required</sup> <a name="CoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.coreDumpConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference CoreDumpConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference">SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference</a>

---

##### `InstancePools`<sup>Required</sup> <a name="InstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instancePools"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsInstancePoolsList InstancePools { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList">SagemakerEndpointConfigProductionVariantsInstancePoolsList</a>

---

##### `ManagedInstanceScaling`<sup>Required</sup> <a name="ManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.managedInstanceScaling"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference ManagedInstanceScaling { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference</a>

---

##### `RoutingConfig`<sup>Required</sup> <a name="RoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.routingConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference RoutingConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference</a>

---

##### `ServerlessConfig`<sup>Required</sup> <a name="ServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.serverlessConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference ServerlessConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference">SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference</a>

---

##### `CapacityReservationConfigInput`<sup>Optional</sup> <a name="CapacityReservationConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.capacityReservationConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsCapacityReservationConfig CapacityReservationConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigProductionVariantsCapacityReservationConfig</a>

---

##### `ContainerStartupHealthCheckTimeoutInSecondsInput`<sup>Optional</sup> <a name="ContainerStartupHealthCheckTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSecondsInput"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `CoreDumpConfigInput`<sup>Optional</sup> <a name="CoreDumpConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.coreDumpConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsCoreDumpConfig CoreDumpConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfig">SagemakerEndpointConfigProductionVariantsCoreDumpConfig</a>

---

##### `EnableSsmAccessInput`<sup>Optional</sup> <a name="EnableSsmAccessInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.enableSsmAccessInput"></a>

```csharp
public bool|IResolvable EnableSsmAccessInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InferenceAmiVersionInput`<sup>Optional</sup> <a name="InferenceAmiVersionInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.inferenceAmiVersionInput"></a>

```csharp
public string InferenceAmiVersionInput { get; }
```

- *Type:* string

---

##### `InitialInstanceCountInput`<sup>Optional</sup> <a name="InitialInstanceCountInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialInstanceCountInput"></a>

```csharp
public double InitialInstanceCountInput { get; }
```

- *Type:* double

---

##### `InitialVariantWeightInput`<sup>Optional</sup> <a name="InitialVariantWeightInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialVariantWeightInput"></a>

```csharp
public double InitialVariantWeightInput { get; }
```

- *Type:* double

---

##### `InstancePoolsInput`<sup>Optional</sup> <a name="InstancePoolsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instancePoolsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsInstancePools[] InstancePoolsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePools">SagemakerEndpointConfigProductionVariantsInstancePools</a>[]

---

##### `InstanceTypeInput`<sup>Optional</sup> <a name="InstanceTypeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instanceTypeInput"></a>

```csharp
public string InstanceTypeInput { get; }
```

- *Type:* string

---

##### `ManagedInstanceScalingInput`<sup>Optional</sup> <a name="ManagedInstanceScalingInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.managedInstanceScalingInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsManagedInstanceScaling ManagedInstanceScalingInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigProductionVariantsManagedInstanceScaling</a>

---

##### `ModelDataDownloadTimeoutInSecondsInput`<sup>Optional</sup> <a name="ModelDataDownloadTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSecondsInput"></a>

```csharp
public double ModelDataDownloadTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `ModelNameInput`<sup>Optional</sup> <a name="ModelNameInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelNameInput"></a>

```csharp
public string ModelNameInput { get; }
```

- *Type:* string

---

##### `RoutingConfigInput`<sup>Optional</sup> <a name="RoutingConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.routingConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsRoutingConfig RoutingConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a>

---

##### `ServerlessConfigInput`<sup>Optional</sup> <a name="ServerlessConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.serverlessConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsServerlessConfig ServerlessConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a>

---

##### `VariantInstanceProvisionTimeoutInSecondsInput`<sup>Optional</sup> <a name="VariantInstanceProvisionTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSecondsInput"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `VariantNameInput`<sup>Optional</sup> <a name="VariantNameInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantNameInput"></a>

```csharp
public string VariantNameInput { get; }
```

- *Type:* string

---

##### `VolumeSizeInGbInput`<sup>Optional</sup> <a name="VolumeSizeInGbInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.volumeSizeInGbInput"></a>

```csharp
public double VolumeSizeInGbInput { get; }
```

- *Type:* double

---

##### `ContainerStartupHealthCheckTimeoutInSeconds`<sup>Required</sup> <a name="ContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `EnableSsmAccess`<sup>Required</sup> <a name="EnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.enableSsmAccess"></a>

```csharp
public bool|IResolvable EnableSsmAccess { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InferenceAmiVersion`<sup>Required</sup> <a name="InferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.inferenceAmiVersion"></a>

```csharp
public string InferenceAmiVersion { get; }
```

- *Type:* string

---

##### `InitialInstanceCount`<sup>Required</sup> <a name="InitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialInstanceCount"></a>

```csharp
public double InitialInstanceCount { get; }
```

- *Type:* double

---

##### `InitialVariantWeight`<sup>Required</sup> <a name="InitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.initialVariantWeight"></a>

```csharp
public double InitialVariantWeight { get; }
```

- *Type:* double

---

##### `InstanceType`<sup>Required</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.instanceType"></a>

```csharp
public string InstanceType { get; }
```

- *Type:* string

---

##### `ModelDataDownloadTimeoutInSeconds`<sup>Required</sup> <a name="ModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSeconds"></a>

```csharp
public double ModelDataDownloadTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `ModelName`<sup>Required</sup> <a name="ModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.modelName"></a>

```csharp
public string ModelName { get; }
```

- *Type:* string

---

##### `VariantInstanceProvisionTimeoutInSeconds`<sup>Required</sup> <a name="VariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSeconds"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `VariantName`<sup>Required</sup> <a name="VariantName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.variantName"></a>

```csharp
public string VariantName { get; }
```

- *Type:* string

---

##### `VolumeSizeInGb`<sup>Required</sup> <a name="VolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.volumeSizeInGb"></a>

```csharp
public double VolumeSizeInGb { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariants InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariants">SagemakerEndpointConfigProductionVariants</a>

---


### SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference <a name="SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.putPrefixAwareRoutingConfig">PutPrefixAwareRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resetPrefixAwareRoutingConfig">ResetPrefixAwareRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resetRoutingStrategy">ResetRoutingStrategy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPrefixAwareRoutingConfig` <a name="PutPrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.putPrefixAwareRoutingConfig"></a>

```csharp
private void PutPrefixAwareRoutingConfig(SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.putPrefixAwareRoutingConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a>

---

##### `ResetPrefixAwareRoutingConfig` <a name="ResetPrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resetPrefixAwareRoutingConfig"></a>

```csharp
private void ResetPrefixAwareRoutingConfig()
```

##### `ResetRoutingStrategy` <a name="ResetRoutingStrategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.resetRoutingStrategy"></a>

```csharp
private void ResetRoutingStrategy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.prefixAwareRoutingConfig">PrefixAwareRoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.prefixAwareRoutingConfigInput">PrefixAwareRoutingConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.routingStrategyInput">RoutingStrategyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.routingStrategy">RoutingStrategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `PrefixAwareRoutingConfig`<sup>Required</sup> <a name="PrefixAwareRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.prefixAwareRoutingConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference PrefixAwareRoutingConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference</a>

---

##### `PrefixAwareRoutingConfigInput`<sup>Optional</sup> <a name="PrefixAwareRoutingConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.prefixAwareRoutingConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig PrefixAwareRoutingConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a>

---

##### `RoutingStrategyInput`<sup>Optional</sup> <a name="RoutingStrategyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.routingStrategyInput"></a>

```csharp
public string RoutingStrategyInput { get; }
```

- *Type:* string

---

##### `RoutingStrategy`<sup>Required</sup> <a name="RoutingStrategy" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.routingStrategy"></a>

```csharp
public string RoutingStrategy { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsRoutingConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfig</a>

---


### SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference <a name="SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resetConcurrencyThreshold">ResetConcurrencyThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resetPrefixLength">ResetPrefixLength</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetConcurrencyThreshold` <a name="ResetConcurrencyThreshold" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resetConcurrencyThreshold"></a>

```csharp
private void ResetConcurrencyThreshold()
```

##### `ResetPrefixLength` <a name="ResetPrefixLength" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.resetPrefixLength"></a>

```csharp
private void ResetPrefixLength()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.concurrencyThresholdInput">ConcurrencyThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.prefixLengthInput">PrefixLengthInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.concurrencyThreshold">ConcurrencyThreshold</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.prefixLength">PrefixLength</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ConcurrencyThresholdInput`<sup>Optional</sup> <a name="ConcurrencyThresholdInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.concurrencyThresholdInput"></a>

```csharp
public double ConcurrencyThresholdInput { get; }
```

- *Type:* double

---

##### `PrefixLengthInput`<sup>Optional</sup> <a name="PrefixLengthInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.prefixLengthInput"></a>

```csharp
public double PrefixLengthInput { get; }
```

- *Type:* double

---

##### `ConcurrencyThreshold`<sup>Required</sup> <a name="ConcurrencyThreshold" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.concurrencyThreshold"></a>

```csharp
public double ConcurrencyThreshold { get; }
```

- *Type:* double

---

##### `PrefixLength`<sup>Required</sup> <a name="PrefixLength" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.prefixLength"></a>

```csharp
public double PrefixLength { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig">SagemakerEndpointConfigProductionVariantsRoutingConfigPrefixAwareRoutingConfig</a>

---


### SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference <a name="SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetMaxConcurrency">ResetMaxConcurrency</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetMemorySizeInMb">ResetMemorySizeInMb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetProvisionedConcurrency">ResetProvisionedConcurrency</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxConcurrency` <a name="ResetMaxConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetMaxConcurrency"></a>

```csharp
private void ResetMaxConcurrency()
```

##### `ResetMemorySizeInMb` <a name="ResetMemorySizeInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetMemorySizeInMb"></a>

```csharp
private void ResetMemorySizeInMb()
```

##### `ResetProvisionedConcurrency` <a name="ResetProvisionedConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.resetProvisionedConcurrency"></a>

```csharp
private void ResetProvisionedConcurrency()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.maxConcurrencyInput">MaxConcurrencyInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.memorySizeInMbInput">MemorySizeInMbInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.provisionedConcurrencyInput">ProvisionedConcurrencyInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.maxConcurrency">MaxConcurrency</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.memorySizeInMb">MemorySizeInMb</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.provisionedConcurrency">ProvisionedConcurrency</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `MaxConcurrencyInput`<sup>Optional</sup> <a name="MaxConcurrencyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.maxConcurrencyInput"></a>

```csharp
public double MaxConcurrencyInput { get; }
```

- *Type:* double

---

##### `MemorySizeInMbInput`<sup>Optional</sup> <a name="MemorySizeInMbInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.memorySizeInMbInput"></a>

```csharp
public double MemorySizeInMbInput { get; }
```

- *Type:* double

---

##### `ProvisionedConcurrencyInput`<sup>Optional</sup> <a name="ProvisionedConcurrencyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.provisionedConcurrencyInput"></a>

```csharp
public double ProvisionedConcurrencyInput { get; }
```

- *Type:* double

---

##### `MaxConcurrency`<sup>Required</sup> <a name="MaxConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.maxConcurrency"></a>

```csharp
public double MaxConcurrency { get; }
```

- *Type:* double

---

##### `MemorySizeInMb`<sup>Required</sup> <a name="MemorySizeInMb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.memorySizeInMb"></a>

```csharp
public double MemorySizeInMb { get; }
```

- *Type:* double

---

##### `ProvisionedConcurrency`<sup>Required</sup> <a name="ProvisionedConcurrency" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.provisionedConcurrency"></a>

```csharp
public double ProvisionedConcurrency { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigProductionVariantsServerlessConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfig">SagemakerEndpointConfigProductionVariantsServerlessConfig</a>

---


### SagemakerEndpointConfigShadowProductionVariantsList <a name="SagemakerEndpointConfigShadowProductionVariantsList" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.get"></a>

```csharp
private SagemakerEndpointConfigShadowProductionVariantsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsList.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariants[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>[]

---


### SagemakerEndpointConfigShadowProductionVariantsOutputReference <a name="SagemakerEndpointConfigShadowProductionVariantsOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigShadowProductionVariantsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCapacityReservationConfig">PutCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCoreDumpConfig">PutCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putInstancePools">PutInstancePools</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putManagedInstanceScaling">PutManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putRoutingConfig">PutRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putServerlessConfig">PutServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetCapacityReservationConfig">ResetCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetContainerStartupHealthCheckTimeoutInSeconds">ResetContainerStartupHealthCheckTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetCoreDumpConfig">ResetCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetEnableSsmAccess">ResetEnableSsmAccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInferenceAmiVersion">ResetInferenceAmiVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInitialInstanceCount">ResetInitialInstanceCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInitialVariantWeight">ResetInitialVariantWeight</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInstancePools">ResetInstancePools</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInstanceType">ResetInstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetManagedInstanceScaling">ResetManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetModelDataDownloadTimeoutInSeconds">ResetModelDataDownloadTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetModelName">ResetModelName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetRoutingConfig">ResetRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetServerlessConfig">ResetServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVariantInstanceProvisionTimeoutInSeconds">ResetVariantInstanceProvisionTimeoutInSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVariantName">ResetVariantName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVolumeSizeInGb">ResetVolumeSizeInGb</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCapacityReservationConfig` <a name="PutCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCapacityReservationConfig"></a>

```csharp
private void PutCapacityReservationConfig(SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCapacityReservationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig</a>

---

##### `PutCoreDumpConfig` <a name="PutCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCoreDumpConfig"></a>

```csharp
private void PutCoreDumpConfig(SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putCoreDumpConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig">SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig</a>

---

##### `PutInstancePools` <a name="PutInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putInstancePools"></a>

```csharp
private void PutInstancePools(IResolvable|SagemakerEndpointConfigShadowProductionVariantsInstancePools[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putInstancePools.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools">SagemakerEndpointConfigShadowProductionVariantsInstancePools</a>[]

---

##### `PutManagedInstanceScaling` <a name="PutManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putManagedInstanceScaling"></a>

```csharp
private void PutManagedInstanceScaling(SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putManagedInstanceScaling.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling</a>

---

##### `PutRoutingConfig` <a name="PutRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putRoutingConfig"></a>

```csharp
private void PutRoutingConfig(SagemakerEndpointConfigShadowProductionVariantsRoutingConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putRoutingConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfig</a>

---

##### `PutServerlessConfig` <a name="PutServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putServerlessConfig"></a>

```csharp
private void PutServerlessConfig(SagemakerEndpointConfigShadowProductionVariantsServerlessConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.putServerlessConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig">SagemakerEndpointConfigShadowProductionVariantsServerlessConfig</a>

---

##### `ResetCapacityReservationConfig` <a name="ResetCapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetCapacityReservationConfig"></a>

```csharp
private void ResetCapacityReservationConfig()
```

##### `ResetContainerStartupHealthCheckTimeoutInSeconds` <a name="ResetContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetContainerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
private void ResetContainerStartupHealthCheckTimeoutInSeconds()
```

##### `ResetCoreDumpConfig` <a name="ResetCoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetCoreDumpConfig"></a>

```csharp
private void ResetCoreDumpConfig()
```

##### `ResetEnableSsmAccess` <a name="ResetEnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetEnableSsmAccess"></a>

```csharp
private void ResetEnableSsmAccess()
```

##### `ResetInferenceAmiVersion` <a name="ResetInferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInferenceAmiVersion"></a>

```csharp
private void ResetInferenceAmiVersion()
```

##### `ResetInitialInstanceCount` <a name="ResetInitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInitialInstanceCount"></a>

```csharp
private void ResetInitialInstanceCount()
```

##### `ResetInitialVariantWeight` <a name="ResetInitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInitialVariantWeight"></a>

```csharp
private void ResetInitialVariantWeight()
```

##### `ResetInstancePools` <a name="ResetInstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInstancePools"></a>

```csharp
private void ResetInstancePools()
```

##### `ResetInstanceType` <a name="ResetInstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetInstanceType"></a>

```csharp
private void ResetInstanceType()
```

##### `ResetManagedInstanceScaling` <a name="ResetManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetManagedInstanceScaling"></a>

```csharp
private void ResetManagedInstanceScaling()
```

##### `ResetModelDataDownloadTimeoutInSeconds` <a name="ResetModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetModelDataDownloadTimeoutInSeconds"></a>

```csharp
private void ResetModelDataDownloadTimeoutInSeconds()
```

##### `ResetModelName` <a name="ResetModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetModelName"></a>

```csharp
private void ResetModelName()
```

##### `ResetRoutingConfig` <a name="ResetRoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetRoutingConfig"></a>

```csharp
private void ResetRoutingConfig()
```

##### `ResetServerlessConfig` <a name="ResetServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetServerlessConfig"></a>

```csharp
private void ResetServerlessConfig()
```

##### `ResetVariantInstanceProvisionTimeoutInSeconds` <a name="ResetVariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVariantInstanceProvisionTimeoutInSeconds"></a>

```csharp
private void ResetVariantInstanceProvisionTimeoutInSeconds()
```

##### `ResetVariantName` <a name="ResetVariantName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVariantName"></a>

```csharp
private void ResetVariantName()
```

##### `ResetVolumeSizeInGb` <a name="ResetVolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.resetVolumeSizeInGb"></a>

```csharp
private void ResetVolumeSizeInGb()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.capacityReservationConfig">CapacityReservationConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference">SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.coreDumpConfig">CoreDumpConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference">SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instancePools">InstancePools</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList">SagemakerEndpointConfigProductionVariantsInstancePoolsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.managedInstanceScaling">ManagedInstanceScaling</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.routingConfig">RoutingConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.serverlessConfig">ServerlessConfig</a></code> | <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference">SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.capacityReservationConfigInput">CapacityReservationConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSecondsInput">ContainerStartupHealthCheckTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.coreDumpConfigInput">CoreDumpConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig">SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.enableSsmAccessInput">EnableSsmAccessInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.inferenceAmiVersionInput">InferenceAmiVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialInstanceCountInput">InitialInstanceCountInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialVariantWeightInput">InitialVariantWeightInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instancePoolsInput">InstancePoolsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools">SagemakerEndpointConfigShadowProductionVariantsInstancePools</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instanceTypeInput">InstanceTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.managedInstanceScalingInput">ManagedInstanceScalingInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSecondsInput">ModelDataDownloadTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelNameInput">ModelNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.routingConfigInput">RoutingConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.serverlessConfigInput">ServerlessConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig">SagemakerEndpointConfigShadowProductionVariantsServerlessConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSecondsInput">VariantInstanceProvisionTimeoutInSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantNameInput">VariantNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.volumeSizeInGbInput">VolumeSizeInGbInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSeconds">ContainerStartupHealthCheckTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.enableSsmAccess">EnableSsmAccess</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.inferenceAmiVersion">InferenceAmiVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialInstanceCount">InitialInstanceCount</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialVariantWeight">InitialVariantWeight</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instanceType">InstanceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSeconds">ModelDataDownloadTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelName">ModelName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSeconds">VariantInstanceProvisionTimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantName">VariantName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.volumeSizeInGb">VolumeSizeInGb</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CapacityReservationConfig`<sup>Required</sup> <a name="CapacityReservationConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.capacityReservationConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference CapacityReservationConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference">SagemakerEndpointConfigProductionVariantsCapacityReservationConfigOutputReference</a>

---

##### `CoreDumpConfig`<sup>Required</sup> <a name="CoreDumpConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.coreDumpConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference CoreDumpConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference">SagemakerEndpointConfigProductionVariantsCoreDumpConfigOutputReference</a>

---

##### `InstancePools`<sup>Required</sup> <a name="InstancePools" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instancePools"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsInstancePoolsList InstancePools { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsInstancePoolsList">SagemakerEndpointConfigProductionVariantsInstancePoolsList</a>

---

##### `ManagedInstanceScaling`<sup>Required</sup> <a name="ManagedInstanceScaling" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.managedInstanceScaling"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference ManagedInstanceScaling { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference">SagemakerEndpointConfigProductionVariantsManagedInstanceScalingOutputReference</a>

---

##### `RoutingConfig`<sup>Required</sup> <a name="RoutingConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.routingConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference RoutingConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference">SagemakerEndpointConfigProductionVariantsRoutingConfigOutputReference</a>

---

##### `ServerlessConfig`<sup>Required</sup> <a name="ServerlessConfig" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.serverlessConfig"></a>

```csharp
public SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference ServerlessConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference">SagemakerEndpointConfigProductionVariantsServerlessConfigOutputReference</a>

---

##### `CapacityReservationConfigInput`<sup>Optional</sup> <a name="CapacityReservationConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.capacityReservationConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig CapacityReservationConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig">SagemakerEndpointConfigShadowProductionVariantsCapacityReservationConfig</a>

---

##### `ContainerStartupHealthCheckTimeoutInSecondsInput`<sup>Optional</sup> <a name="ContainerStartupHealthCheckTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSecondsInput"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `CoreDumpConfigInput`<sup>Optional</sup> <a name="CoreDumpConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.coreDumpConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig CoreDumpConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig">SagemakerEndpointConfigShadowProductionVariantsCoreDumpConfig</a>

---

##### `EnableSsmAccessInput`<sup>Optional</sup> <a name="EnableSsmAccessInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.enableSsmAccessInput"></a>

```csharp
public bool|IResolvable EnableSsmAccessInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InferenceAmiVersionInput`<sup>Optional</sup> <a name="InferenceAmiVersionInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.inferenceAmiVersionInput"></a>

```csharp
public string InferenceAmiVersionInput { get; }
```

- *Type:* string

---

##### `InitialInstanceCountInput`<sup>Optional</sup> <a name="InitialInstanceCountInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialInstanceCountInput"></a>

```csharp
public double InitialInstanceCountInput { get; }
```

- *Type:* double

---

##### `InitialVariantWeightInput`<sup>Optional</sup> <a name="InitialVariantWeightInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialVariantWeightInput"></a>

```csharp
public double InitialVariantWeightInput { get; }
```

- *Type:* double

---

##### `InstancePoolsInput`<sup>Optional</sup> <a name="InstancePoolsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instancePoolsInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsInstancePools[] InstancePoolsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsInstancePools">SagemakerEndpointConfigShadowProductionVariantsInstancePools</a>[]

---

##### `InstanceTypeInput`<sup>Optional</sup> <a name="InstanceTypeInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instanceTypeInput"></a>

```csharp
public string InstanceTypeInput { get; }
```

- *Type:* string

---

##### `ManagedInstanceScalingInput`<sup>Optional</sup> <a name="ManagedInstanceScalingInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.managedInstanceScalingInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling ManagedInstanceScalingInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling">SagemakerEndpointConfigShadowProductionVariantsManagedInstanceScaling</a>

---

##### `ModelDataDownloadTimeoutInSecondsInput`<sup>Optional</sup> <a name="ModelDataDownloadTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSecondsInput"></a>

```csharp
public double ModelDataDownloadTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `ModelNameInput`<sup>Optional</sup> <a name="ModelNameInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelNameInput"></a>

```csharp
public string ModelNameInput { get; }
```

- *Type:* string

---

##### `RoutingConfigInput`<sup>Optional</sup> <a name="RoutingConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.routingConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsRoutingConfig RoutingConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsRoutingConfig">SagemakerEndpointConfigShadowProductionVariantsRoutingConfig</a>

---

##### `ServerlessConfigInput`<sup>Optional</sup> <a name="ServerlessConfigInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.serverlessConfigInput"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariantsServerlessConfig ServerlessConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsServerlessConfig">SagemakerEndpointConfigShadowProductionVariantsServerlessConfig</a>

---

##### `VariantInstanceProvisionTimeoutInSecondsInput`<sup>Optional</sup> <a name="VariantInstanceProvisionTimeoutInSecondsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSecondsInput"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSecondsInput { get; }
```

- *Type:* double

---

##### `VariantNameInput`<sup>Optional</sup> <a name="VariantNameInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantNameInput"></a>

```csharp
public string VariantNameInput { get; }
```

- *Type:* string

---

##### `VolumeSizeInGbInput`<sup>Optional</sup> <a name="VolumeSizeInGbInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.volumeSizeInGbInput"></a>

```csharp
public double VolumeSizeInGbInput { get; }
```

- *Type:* double

---

##### `ContainerStartupHealthCheckTimeoutInSeconds`<sup>Required</sup> <a name="ContainerStartupHealthCheckTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.containerStartupHealthCheckTimeoutInSeconds"></a>

```csharp
public double ContainerStartupHealthCheckTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `EnableSsmAccess`<sup>Required</sup> <a name="EnableSsmAccess" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.enableSsmAccess"></a>

```csharp
public bool|IResolvable EnableSsmAccess { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InferenceAmiVersion`<sup>Required</sup> <a name="InferenceAmiVersion" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.inferenceAmiVersion"></a>

```csharp
public string InferenceAmiVersion { get; }
```

- *Type:* string

---

##### `InitialInstanceCount`<sup>Required</sup> <a name="InitialInstanceCount" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialInstanceCount"></a>

```csharp
public double InitialInstanceCount { get; }
```

- *Type:* double

---

##### `InitialVariantWeight`<sup>Required</sup> <a name="InitialVariantWeight" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.initialVariantWeight"></a>

```csharp
public double InitialVariantWeight { get; }
```

- *Type:* double

---

##### `InstanceType`<sup>Required</sup> <a name="InstanceType" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.instanceType"></a>

```csharp
public string InstanceType { get; }
```

- *Type:* string

---

##### `ModelDataDownloadTimeoutInSeconds`<sup>Required</sup> <a name="ModelDataDownloadTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelDataDownloadTimeoutInSeconds"></a>

```csharp
public double ModelDataDownloadTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `ModelName`<sup>Required</sup> <a name="ModelName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.modelName"></a>

```csharp
public string ModelName { get; }
```

- *Type:* string

---

##### `VariantInstanceProvisionTimeoutInSeconds`<sup>Required</sup> <a name="VariantInstanceProvisionTimeoutInSeconds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantInstanceProvisionTimeoutInSeconds"></a>

```csharp
public double VariantInstanceProvisionTimeoutInSeconds { get; }
```

- *Type:* double

---

##### `VariantName`<sup>Required</sup> <a name="VariantName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.variantName"></a>

```csharp
public string VariantName { get; }
```

- *Type:* string

---

##### `VolumeSizeInGb`<sup>Required</sup> <a name="VolumeSizeInGb" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.volumeSizeInGb"></a>

```csharp
public double VolumeSizeInGb { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariantsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigShadowProductionVariants InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigShadowProductionVariants">SagemakerEndpointConfigShadowProductionVariants</a>

---


### SagemakerEndpointConfigTagsList <a name="SagemakerEndpointConfigTagsList" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.get"></a>

```csharp
private SagemakerEndpointConfigTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsList.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>[]

---


### SagemakerEndpointConfigTagsOutputReference <a name="SagemakerEndpointConfigTagsOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigTags">SagemakerEndpointConfigTags</a>

---


### SagemakerEndpointConfigVpcConfigOutputReference <a name="SagemakerEndpointConfigVpcConfigOutputReference" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SagemakerEndpointConfigVpcConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resetSecurityGroupIds">ResetSecurityGroupIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resetSubnets">ResetSubnets</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSecurityGroupIds` <a name="ResetSecurityGroupIds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resetSecurityGroupIds"></a>

```csharp
private void ResetSecurityGroupIds()
```

##### `ResetSubnets` <a name="ResetSubnets" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.resetSubnets"></a>

```csharp
private void ResetSubnets()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.securityGroupIdsInput">SecurityGroupIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.subnetsInput">SubnetsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.securityGroupIds">SecurityGroupIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.subnets">Subnets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `SecurityGroupIdsInput`<sup>Optional</sup> <a name="SecurityGroupIdsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.securityGroupIdsInput"></a>

```csharp
public string[] SecurityGroupIdsInput { get; }
```

- *Type:* string[]

---

##### `SubnetsInput`<sup>Optional</sup> <a name="SubnetsInput" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.subnetsInput"></a>

```csharp
public string[] SubnetsInput { get; }
```

- *Type:* string[]

---

##### `SecurityGroupIds`<sup>Required</sup> <a name="SecurityGroupIds" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.securityGroupIds"></a>

```csharp
public string[] SecurityGroupIds { get; }
```

- *Type:* string[]

---

##### `Subnets`<sup>Required</sup> <a name="Subnets" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.subnets"></a>

```csharp
public string[] Subnets { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SagemakerEndpointConfigVpcConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.sagemakerEndpointConfig.SagemakerEndpointConfigVpcConfig">SagemakerEndpointConfigVpcConfig</a>

---



