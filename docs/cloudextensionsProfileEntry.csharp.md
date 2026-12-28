# `cloudextensionsProfileEntry` Submodule <a name="`cloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.cloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudextensionsProfileEntry <a name="CloudextensionsProfileEntry" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntry(Construct Scope, string Id, CloudextensionsProfileEntryConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig">CloudextensionsProfileEntryConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig">CloudextensionsProfileEntryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces">PutInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy">PutVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove">ResetApprove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole">ResetExecutionRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces">ResetInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings">ResetSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy">ResetVersionPolicy</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutInterfaces` <a name="PutInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces"></a>

```csharp
private void PutInterfaces(IResolvable|CloudextensionsProfileEntryInterfaces[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags"></a>

```csharp
private void PutTags(IResolvable|CloudextensionsProfileEntryTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---

##### `PutVersionPolicy` <a name="PutVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy"></a>

```csharp
private void PutVersionPolicy(CloudextensionsProfileEntryVersionPolicy Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `ResetApprove` <a name="ResetApprove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove"></a>

```csharp
private void ResetApprove()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription"></a>

```csharp
private void ResetDescription()
```

##### `ResetExecutionRole` <a name="ResetExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole"></a>

```csharp
private void ResetExecutionRole()
```

##### `ResetInterfaces` <a name="ResetInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces"></a>

```csharp
private void ResetInterfaces()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetSettings` <a name="ResetSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings"></a>

```csharp
private void ResetSettings()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetVersionPolicy` <a name="ResetVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy"></a>

```csharp
private void ResetVersionPolicy()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CloudextensionsProfileEntry.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CloudextensionsProfileEntry.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CloudextensionsProfileEntry.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CloudextensionsProfileEntry.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CloudextensionsProfileEntry to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the CloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved">Approved</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings">EffectiveSettings</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName">ExtensionDisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited">Inherited</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces">Interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion">LatestVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId">ProfileEntryId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName">ProfileName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion">ResolvedVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy">VersionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput">ApproveInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput">DescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput">ExecutionRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput">ExtensionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput">InterfacesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput">ProfileIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput">SettingsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput">VersionPolicyInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve">Approve</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole">ExecutionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId">ExtensionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId">ProfileId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings">Settings</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Approved`<sup>Required</sup> <a name="Approved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved"></a>

```csharp
public CloudextensionsProfileEntryApprovedMap Approved { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a>

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `EffectiveSettings`<sup>Required</sup> <a name="EffectiveSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings"></a>

```csharp
public string EffectiveSettings { get; }
```

- *Type:* string

---

##### `ExtensionDisplayName`<sup>Required</sup> <a name="ExtensionDisplayName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName"></a>

```csharp
public string ExtensionDisplayName { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Inherited`<sup>Required</sup> <a name="Inherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited"></a>

```csharp
public CloudextensionsProfileEntryInheritedOutputReference Inherited { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `Interfaces`<sup>Required</sup> <a name="Interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces"></a>

```csharp
public CloudextensionsProfileEntryInterfacesList Interfaces { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a>

---

##### `LatestVersion`<sup>Required</sup> <a name="LatestVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion"></a>

```csharp
public string LatestVersion { get; }
```

- *Type:* string

---

##### `ProfileEntryId`<sup>Required</sup> <a name="ProfileEntryId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId"></a>

```csharp
public string ProfileEntryId { get; }
```

- *Type:* string

---

##### `ProfileName`<sup>Required</sup> <a name="ProfileName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName"></a>

```csharp
public string ProfileName { get; }
```

- *Type:* string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion"></a>

```csharp
public string ResolvedVersion { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags"></a>

```csharp
public CloudextensionsProfileEntryTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a>

---

##### `VersionPolicy`<sup>Required</sup> <a name="VersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy"></a>

```csharp
public CloudextensionsProfileEntryVersionPolicyOutputReference VersionPolicy { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `ApproveInput`<sup>Optional</sup> <a name="ApproveInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput"></a>

```csharp
public string[] ApproveInput { get; }
```

- *Type:* string[]

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput"></a>

```csharp
public string DescriptionInput { get; }
```

- *Type:* string

---

##### `ExecutionRoleInput`<sup>Optional</sup> <a name="ExecutionRoleInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput"></a>

```csharp
public string ExecutionRoleInput { get; }
```

- *Type:* string

---

##### `ExtensionIdInput`<sup>Optional</sup> <a name="ExtensionIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput"></a>

```csharp
public string ExtensionIdInput { get; }
```

- *Type:* string

---

##### `InterfacesInput`<sup>Optional</sup> <a name="InterfacesInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfaces[] InterfacesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProfileIdInput`<sup>Optional</sup> <a name="ProfileIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput"></a>

```csharp
public string ProfileIdInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput"></a>

```csharp
public string SettingsInput { get; }
```

- *Type:* string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---

##### `VersionPolicyInput`<sup>Optional</sup> <a name="VersionPolicyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryVersionPolicy VersionPolicyInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `Approve`<sup>Required</sup> <a name="Approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve"></a>

```csharp
public string[] Approve { get; }
```

- *Type:* string[]

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `ExecutionRole`<sup>Required</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole"></a>

```csharp
public string ExecutionRole { get; }
```

- *Type:* string

---

##### `ExtensionId`<sup>Required</sup> <a name="ExtensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId"></a>

```csharp
public string ExtensionId { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ProfileId`<sup>Required</sup> <a name="ProfileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId"></a>

```csharp
public string ProfileId { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings"></a>

```csharp
public string Settings { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsProfileEntryApproved <a name="CloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApproved {

};
```


### CloudextensionsProfileEntryApprovedAws <a name="CloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedAws {

};
```


### CloudextensionsProfileEntryApprovedExec <a name="CloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedExec {

};
```


### CloudextensionsProfileEntryApprovedFilesystem <a name="CloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedFilesystem {

};
```


### CloudextensionsProfileEntryConfig <a name="CloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string ExtensionId,
    string ProfileId,
    string[] Approve = null,
    string Description = null,
    string ExecutionRole = null,
    IResolvable|CloudextensionsProfileEntryInterfaces[] Interfaces = null,
    string Name = null,
    string Settings = null,
    IResolvable|CloudextensionsProfileEntryTags[] Tags = null,
    CloudextensionsProfileEntryVersionPolicy VersionPolicy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId">ExtensionId</a></code> | <code>string</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId">ProfileId</a></code> | <code>string</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve">Approve</a></code> | <code>string[]</code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description">Description</a></code> | <code>string</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole">ExecutionRole</a></code> | <code>string</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces">Interfaces</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name">Name</a></code> | <code>string</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings">Settings</a></code> | <code>string</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy">VersionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `ExtensionId`<sup>Required</sup> <a name="ExtensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId"></a>

```csharp
public string ExtensionId { get; set; }
```

- *Type:* string

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `ProfileId`<sup>Required</sup> <a name="ProfileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId"></a>

```csharp
public string ProfileId { get; set; }
```

- *Type:* string

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `Approve`<sup>Optional</sup> <a name="Approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve"></a>

```csharp
public string[] Approve { get; set; }
```

- *Type:* string[]

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description"></a>

```csharp
public string Description { get; set; }
```

- *Type:* string

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `ExecutionRole`<sup>Optional</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole"></a>

```csharp
public string ExecutionRole { get; set; }
```

- *Type:* string

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `Interfaces`<sup>Optional</sup> <a name="Interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfaces[] Interfaces { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `Settings`<sup>Optional</sup> <a name="Settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings"></a>

```csharp
public string Settings { get; set; }
```

- *Type:* string

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `VersionPolicy`<sup>Optional</sup> <a name="VersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy"></a>

```csharp
public CloudextensionsProfileEntryVersionPolicy VersionPolicy { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

### CloudextensionsProfileEntryInherited <a name="CloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInherited {

};
```


### CloudextensionsProfileEntryInheritedInterfaceDefaults <a name="CloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaults {

};
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp {

};
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication {

};
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey {

};
```


### CloudextensionsProfileEntryInterfaces <a name="CloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfaces {
    CloudextensionsProfileEntryInterfacesHttp Http = null,
    string InterfaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | Options for an HTTP interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId">InterfaceId</a></code> | <code>string</code> | The id of an interface the extension declares. |

---

##### `Http`<sup>Optional</sup> <a name="Http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttp Http { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

Options for an HTTP interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http | CloudextensionsProfileEntry#http}

---

##### `InterfaceId`<sup>Optional</sup> <a name="InterfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId"></a>

```csharp
public string InterfaceId { get; set; }
```

- *Type:* string

The id of an interface the extension declares.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id | CloudextensionsProfileEntry#interface_id}

---

### CloudextensionsProfileEntryInterfacesHttp <a name="CloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttp {
    CloudextensionsProfileEntryInterfacesHttpAuthentication Authentication = null,
    string BasePath = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | How clients authenticate to the interface. When omitted, the interface uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath">BasePath</a></code> | <code>string</code> | The base path the service serves the interface under, one path segment without a slash. |

---

##### `Authentication`<sup>Optional</sup> <a name="Authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

How clients authenticate to the interface. When omitted, the interface uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication | CloudextensionsProfileEntry#authentication}

---

##### `BasePath`<sup>Optional</sup> <a name="BasePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath"></a>

```csharp
public string BasePath { get; set; }
```

- *Type:* string

The base path the service serves the interface under, one path segment without a slash.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path | CloudextensionsProfileEntry#base_path}

---

### CloudextensionsProfileEntryInterfacesHttpAuthentication <a name="CloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthentication {
    CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey ExtensionKey = null,
    bool|IResolvable None = null,
    string RuntimeCredentials = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | Clients sign their requests with SigV4 using a key the service issues for the interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none">None</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether clients may interact with the extension interface without authenticating. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>string</code> | Clients sign their requests with SigV4 using the AWS credentials the runtime holds. |

---

##### `ExtensionKey`<sup>Optional</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey ExtensionKey { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key | CloudextensionsProfileEntry#extension_key}

---

##### `None`<sup>Optional</sup> <a name="None" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none"></a>

```csharp
public bool|IResolvable None { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none | CloudextensionsProfileEntry#none}

---

##### `RuntimeCredentials`<sup>Optional</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials"></a>

```csharp
public string RuntimeCredentials { get; set; }
```

- *Type:* string

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials | CloudextensionsProfileEntry#runtime_credentials}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey {
    string AccessKeyId = null,
    CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey SecretKey = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId">AccessKeyId</a></code> | <code>string</code> | The service-generated access key id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey">SecretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | The secret key, supplied inline or by reference to a Secrets Manager secret. |

---

##### `AccessKeyId`<sup>Optional</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId"></a>

```csharp
public string AccessKeyId { get; set; }
```

- *Type:* string

The service-generated access key id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id | CloudextensionsProfileEntry#access_key_id}

---

##### `SecretKey`<sup>Optional</sup> <a name="SecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey SecretKey { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key | CloudextensionsProfileEntry#secret_key}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey {
    string Literal = null,
    string Reference = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal">Literal</a></code> | <code>string</code> | The secret key value supplied inline. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference">Reference</a></code> | <code>string</code> | The ARN of a Secrets Manager secret holding the secret key. |

---

##### `Literal`<sup>Optional</sup> <a name="Literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal"></a>

```csharp
public string Literal { get; set; }
```

- *Type:* string

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal | CloudextensionsProfileEntry#literal}

---

##### `Reference`<sup>Optional</sup> <a name="Reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference"></a>

```csharp
public string Reference { get; set; }
```

- *Type:* string

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference | CloudextensionsProfileEntry#reference}

---

### CloudextensionsProfileEntryTags <a name="CloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key">Key</a></code> | <code>string</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value">Value</a></code> | <code>string</code> | The value of the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key | CloudextensionsProfileEntry#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value | CloudextensionsProfileEntry#value}

---

### CloudextensionsProfileEntryVersionPolicy <a name="CloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryVersionPolicy {
    string UpdateStrategy = null,
    string VersionSelector = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy">UpdateStrategy</a></code> | <code>string</code> | The update strategy to use when a new extension version is available. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector">VersionSelector</a></code> | <code>string</code> | An optional version selector that constrains which extension versions are eligible. |

---

##### `UpdateStrategy`<sup>Optional</sup> <a name="UpdateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy"></a>

```csharp
public string UpdateStrategy { get; set; }
```

- *Type:* string

The update strategy to use when a new extension version is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy | CloudextensionsProfileEntry#update_strategy}

---

##### `VersionSelector`<sup>Optional</sup> <a name="VersionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector"></a>

```csharp
public string VersionSelector { get; set; }
```

- *Type:* string

An optional version selector that constrains which extension versions are eligible.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector | CloudextensionsProfileEntry#version_selector}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsProfileEntryApprovedAwsOutputReference <a name="CloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedAwsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services">Services</a></code> | <code>Io.Cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Services`<sup>Required</sup> <a name="Services" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```csharp
public StringListMap Services { get; }
```

- *Type:* Io.Cdktn.StringListMap

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryApprovedAws InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a>

---


### CloudextensionsProfileEntryApprovedExecOutputReference <a name="CloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedExecOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args">Args</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command">Command</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">TimeoutInSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Args`<sup>Required</sup> <a name="Args" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```csharp
public string[] Args { get; }
```

- *Type:* string[]

---

##### `Command`<sup>Required</sup> <a name="Command" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```csharp
public string Command { get; }
```

- *Type:* string

---

##### `TimeoutInSeconds`<sup>Required</sup> <a name="TimeoutInSeconds" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```csharp
public double TimeoutInSeconds { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryApprovedExec InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a>

---


### CloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="CloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedFilesystemOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">AccessMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">CreateMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">Directory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">Paths</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessMode`<sup>Required</sup> <a name="AccessMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```csharp
public string AccessMode { get; }
```

- *Type:* string

---

##### `CreateMode`<sup>Required</sup> <a name="CreateMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```csharp
public string CreateMode { get; }
```

- *Type:* string

---

##### `Directory`<sup>Required</sup> <a name="Directory" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```csharp
public string Directory { get; }
```

- *Type:* string

---

##### `Paths`<sup>Required</sup> <a name="Paths" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```csharp
public string[] Paths { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryApprovedFilesystem InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a>

---


### CloudextensionsProfileEntryApprovedMap <a name="CloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedMap(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get">Get</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get"></a>

```csharp
private CloudextensionsProfileEntryApprovedOutputReference Get(string Key)
```

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### CloudextensionsProfileEntryApprovedOutputReference <a name="CloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryApprovedOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, string ComplexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">ComplexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectKey`<sup>Required</sup> <a name="ComplexObjectKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws">Aws</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec">Exec</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem">Filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Aws`<sup>Required</sup> <a name="Aws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```csharp
public CloudextensionsProfileEntryApprovedAwsOutputReference Aws { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `Exec`<sup>Required</sup> <a name="Exec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```csharp
public CloudextensionsProfileEntryApprovedExecOutputReference Exec { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `Filesystem`<sup>Required</sup> <a name="Filesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```csharp
public CloudextensionsProfileEntryApprovedFilesystemOutputReference Filesystem { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryApproved InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```csharp
public string AccessKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">None</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExtensionKey`<sup>Required</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference ExtensionKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `None`<sup>Required</sup> <a name="None" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```csharp
public IResolvable None { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `RuntimeCredentials`<sup>Required</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```csharp
public string RuntimeCredentials { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Http`<sup>Required</sup> <a name="Http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference Http { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaults InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### CloudextensionsProfileEntryInheritedOutputReference <a name="CloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInheritedOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole">ExecutionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">InterfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExecutionRole`<sup>Required</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```csharp
public string ExecutionRole { get; }
```

- *Type:* string

---

##### `InterfaceDefaults`<sup>Required</sup> <a name="InterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```csharp
public CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference InterfaceDefaults { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```csharp
public CloudextensionsProfileEntryInherited InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey">PutSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId">ResetAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey">ResetSecretKey</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSecretKey` <a name="PutSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey"></a>

```csharp
private void PutSecretKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `ResetAccessKeyId` <a name="ResetAccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId"></a>

```csharp
private void ResetAccessKeyId()
```

##### `ResetSecretKey` <a name="ResetSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey"></a>

```csharp
private void ResetSecretKey()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">SecretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput">AccessKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput">SecretKeyInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `SecretKey`<sup>Required</sup> <a name="SecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference SecretKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `AccessKeyIdInput`<sup>Optional</sup> <a name="AccessKeyIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput"></a>

```csharp
public string AccessKeyIdInput { get; }
```

- *Type:* string

---

##### `SecretKeyInput`<sup>Optional</sup> <a name="SecretKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey SecretKeyInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```csharp
public string AccessKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral">ResetLiteral</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference">ResetReference</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetLiteral` <a name="ResetLiteral" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral"></a>

```csharp
private void ResetLiteral()
```

##### `ResetReference` <a name="ResetReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference"></a>

```csharp
private void ResetReference()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput">LiteralInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput">ReferenceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">Literal</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">Reference</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LiteralInput`<sup>Optional</sup> <a name="LiteralInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput"></a>

```csharp
public string LiteralInput { get; }
```

- *Type:* string

---

##### `ReferenceInput`<sup>Optional</sup> <a name="ReferenceInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput"></a>

```csharp
public string ReferenceInput { get; }
```

- *Type:* string

---

##### `Literal`<sup>Required</sup> <a name="Literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```csharp
public string Literal { get; }
```

- *Type:* string

---

##### `Reference`<sup>Required</sup> <a name="Reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```csharp
public string Reference { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey">PutExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey">ResetExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone">ResetNone</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials">ResetRuntimeCredentials</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutExtensionKey` <a name="PutExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey"></a>

```csharp
private void PutExtensionKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `ResetExtensionKey` <a name="ResetExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey"></a>

```csharp
private void ResetExtensionKey()
```

##### `ResetNone` <a name="ResetNone" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone"></a>

```csharp
private void ResetNone()
```

##### `ResetRuntimeCredentials` <a name="ResetRuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials"></a>

```csharp
private void ResetRuntimeCredentials()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput">ExtensionKeyInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput">NoneInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput">RuntimeCredentialsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">None</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExtensionKey`<sup>Required</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference ExtensionKey { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `ExtensionKeyInput`<sup>Optional</sup> <a name="ExtensionKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey ExtensionKeyInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `NoneInput`<sup>Optional</sup> <a name="NoneInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput"></a>

```csharp
public bool|IResolvable NoneInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `RuntimeCredentialsInput`<sup>Optional</sup> <a name="RuntimeCredentialsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput"></a>

```csharp
public string RuntimeCredentialsInput { get; }
```

- *Type:* string

---

##### `None`<sup>Required</sup> <a name="None" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```csharp
public bool|IResolvable None { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `RuntimeCredentials`<sup>Required</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```csharp
public string RuntimeCredentials { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### CloudextensionsProfileEntryInterfacesHttpOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesHttpOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication">ResetAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath">ResetBasePath</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication"></a>

```csharp
private void PutAuthentication(CloudextensionsProfileEntryInterfacesHttpAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `ResetAuthentication` <a name="ResetAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication"></a>

```csharp
private void ResetAuthentication()
```

##### `ResetBasePath` <a name="ResetBasePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath"></a>

```csharp
private void ResetBasePath()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput">BasePathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">BasePath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `BasePathInput`<sup>Optional</sup> <a name="BasePathInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput"></a>

```csharp
public string BasePathInput { get; }
```

- *Type:* string

---

##### `BasePath`<sup>Required</sup> <a name="BasePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```csharp
public string BasePath { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttp InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---


### CloudextensionsProfileEntryInterfacesList <a name="CloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get"></a>

```csharp
private CloudextensionsProfileEntryInterfacesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfaces[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---


### CloudextensionsProfileEntryInterfacesOutputReference <a name="CloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryInterfacesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp">PutHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp">ResetHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId">ResetInterfaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutHttp` <a name="PutHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp"></a>

```csharp
private void PutHttp(CloudextensionsProfileEntryInterfacesHttp Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `ResetHttp` <a name="ResetHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp"></a>

```csharp
private void ResetHttp()
```

##### `ResetInterfaceId` <a name="ResetInterfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId"></a>

```csharp
private void ResetInterfaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput">HttpInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput">InterfaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">InterfaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Http`<sup>Required</sup> <a name="Http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```csharp
public CloudextensionsProfileEntryInterfacesHttpOutputReference Http { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `HttpInput`<sup>Optional</sup> <a name="HttpInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfacesHttp HttpInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `InterfaceIdInput`<sup>Optional</sup> <a name="InterfaceIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput"></a>

```csharp
public string InterfaceIdInput { get; }
```

- *Type:* string

---

##### `InterfaceId`<sup>Required</sup> <a name="InterfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```csharp
public string InterfaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryInterfaces InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>

---


### CloudextensionsProfileEntryTagsList <a name="CloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get"></a>

```csharp
private CloudextensionsProfileEntryTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---


### CloudextensionsProfileEntryTagsOutputReference <a name="CloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>

---


### CloudextensionsProfileEntryVersionPolicyOutputReference <a name="CloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CloudextensionsProfileEntryVersionPolicyOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy">ResetUpdateStrategy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector">ResetVersionSelector</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetUpdateStrategy` <a name="ResetUpdateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy"></a>

```csharp
private void ResetUpdateStrategy()
```

##### `ResetVersionSelector` <a name="ResetVersionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector"></a>

```csharp
private void ResetVersionSelector()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput">UpdateStrategyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput">VersionSelectorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">UpdateStrategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">VersionSelector</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `UpdateStrategyInput`<sup>Optional</sup> <a name="UpdateStrategyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput"></a>

```csharp
public string UpdateStrategyInput { get; }
```

- *Type:* string

---

##### `VersionSelectorInput`<sup>Optional</sup> <a name="VersionSelectorInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput"></a>

```csharp
public string VersionSelectorInput { get; }
```

- *Type:* string

---

##### `UpdateStrategy`<sup>Required</sup> <a name="UpdateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```csharp
public string UpdateStrategy { get; }
```

- *Type:* string

---

##### `VersionSelector`<sup>Required</sup> <a name="VersionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```csharp
public string VersionSelector { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CloudextensionsProfileEntryVersionPolicy InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---



