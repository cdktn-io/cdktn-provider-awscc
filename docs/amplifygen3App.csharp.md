# `amplifygen3App` Submodule <a name="`amplifygen3App` Submodule" id="@cdktn/provider-awscc.amplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3App <a name="Amplifygen3App" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app | awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3App(Construct Scope, string Id, Amplifygen3AppConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig">Amplifygen3AppConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig">Amplifygen3AppConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend">PutBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment">PutPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment">PutProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig">PutSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb">PutWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend">ResetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig">ResetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb">ResetWeb</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutBackend` <a name="PutBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend"></a>

```csharp
private void PutBackend(Amplifygen3AppBackend Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `PutPreviewEnvironment` <a name="PutPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment"></a>

```csharp
private void PutPreviewEnvironment(Amplifygen3AppPreviewEnvironment Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `PutProductionEnvironment` <a name="PutProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment"></a>

```csharp
private void PutProductionEnvironment(Amplifygen3AppProductionEnvironment Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `PutSourceConfig` <a name="PutSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig"></a>

```csharp
private void PutSourceConfig(Amplifygen3AppSourceConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags"></a>

```csharp
private void PutTags(IResolvable|Amplifygen3AppTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---

##### `PutWeb` <a name="PutWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb"></a>

```csharp
private void PutWeb(Amplifygen3AppWeb Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `ResetBackend` <a name="ResetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend"></a>

```csharp
private void ResetBackend()
```

##### `ResetSourceConfig` <a name="ResetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig"></a>

```csharp
private void ResetSourceConfig()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetWeb` <a name="ResetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb"></a>

```csharp
private void ResetWeb()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3App.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3App.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3App.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3App.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3App to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn">AppArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment">PreviewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment">ProductionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput">AppNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput">BackendInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput">PreviewEnvironmentInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput">ProductionEnvironmentInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput">SourceConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput">WebInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName">AppName</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `AppArn`<sup>Required</sup> <a name="AppArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn"></a>

```csharp
public string AppArn { get; }
```

- *Type:* string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend"></a>

```csharp
public Amplifygen3AppBackendOutputReference Backend { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `PreviewEnvironment`<sup>Required</sup> <a name="PreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentOutputReference PreviewEnvironment { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `ProductionEnvironment`<sup>Required</sup> <a name="ProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentOutputReference ProductionEnvironment { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig"></a>

```csharp
public Amplifygen3AppSourceConfigOutputReference SourceConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags"></a>

```csharp
public Amplifygen3AppTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web"></a>

```csharp
public Amplifygen3AppWebOutputReference Web { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a>

---

##### `AppNameInput`<sup>Optional</sup> <a name="AppNameInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput"></a>

```csharp
public string AppNameInput { get; }
```

- *Type:* string

---

##### `BackendInput`<sup>Optional</sup> <a name="BackendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput"></a>

```csharp
public IResolvable|Amplifygen3AppBackend BackendInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `PreviewEnvironmentInput`<sup>Optional</sup> <a name="PreviewEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironment PreviewEnvironmentInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `ProductionEnvironmentInput`<sup>Optional</sup> <a name="ProductionEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput"></a>

```csharp
public IResolvable|Amplifygen3AppProductionEnvironment ProductionEnvironmentInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `SourceConfigInput`<sup>Optional</sup> <a name="SourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfig SourceConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput"></a>

```csharp
public IResolvable|Amplifygen3AppTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---

##### `WebInput`<sup>Optional</sup> <a name="WebInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput"></a>

```csharp
public IResolvable|Amplifygen3AppWeb WebInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName"></a>

```csharp
public string AppName { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3AppBackend <a name="Amplifygen3AppBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppBackend {
    string MigrationsDirectory = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory">MigrationsDirectory</a></code> | <code>string</code> | Where the migration files are, as a path from the root of the source. |

---

##### `MigrationsDirectory`<sup>Optional</sup> <a name="MigrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory"></a>

```csharp
public string MigrationsDirectory { get; set; }
```

- *Type:* string

Where the migration files are, as a path from the root of the source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory | Amplifygen3App#migrations_directory}

---

### Amplifygen3AppConfig <a name="Amplifygen3AppConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string AppName,
    Amplifygen3AppPreviewEnvironment PreviewEnvironment,
    Amplifygen3AppProductionEnvironment ProductionEnvironment,
    Amplifygen3AppBackend Backend = null,
    Amplifygen3AppSourceConfig SourceConfig = null,
    IResolvable|Amplifygen3AppTags[] Tags = null,
    Amplifygen3AppWeb Web = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName">AppName</a></code> | <code>string</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment">PreviewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment">ProductionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName"></a>

```csharp
public string AppName { get; set; }
```

- *Type:* string

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `PreviewEnvironment`<sup>Required</sup> <a name="PreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment"></a>

```csharp
public Amplifygen3AppPreviewEnvironment PreviewEnvironment { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `ProductionEnvironment`<sup>Required</sup> <a name="ProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment"></a>

```csharp
public Amplifygen3AppProductionEnvironment ProductionEnvironment { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `Backend`<sup>Optional</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend"></a>

```csharp
public Amplifygen3AppBackend Backend { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `SourceConfig`<sup>Optional</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig"></a>

```csharp
public Amplifygen3AppSourceConfig SourceConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags"></a>

```csharp
public IResolvable|Amplifygen3AppTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `Web`<sup>Optional</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web"></a>

```csharp
public Amplifygen3AppWeb Web { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironment <a name="Amplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironment {
    string EnvironmentRoleArn,
    Amplifygen3AppPreviewEnvironmentBackend Backend = null,
    string EnvironmentRolePermissionMode = null,
    IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] EnvironmentVariables = null,
    Amplifygen3AppPreviewEnvironmentGradualRolloutConfig GradualRolloutConfig = null,
    Amplifygen3AppPreviewEnvironmentNetworkConfig NetworkConfig = null,
    Amplifygen3AppPreviewEnvironmentSourceConfig SourceConfig = null,
    IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs[] WafLogConfigs = null,
    Amplifygen3AppPreviewEnvironmentWeb Web = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables">EnvironmentVariables</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs">WafLogConfigs</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn"></a>

```csharp
public string EnvironmentRoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `Backend`<sup>Optional</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackend Backend { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `EnvironmentRolePermissionMode`<sup>Optional</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode"></a>

```csharp
public string EnvironmentRolePermissionMode { get; set; }
```

- *Type:* string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] EnvironmentVariables { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `GradualRolloutConfig`<sup>Optional</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfig GradualRolloutConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `NetworkConfig`<sup>Optional</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentNetworkConfig NetworkConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `SourceConfig`<sup>Optional</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentSourceConfig SourceConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `WafLogConfigs`<sup>Optional</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs[] WafLogConfigs { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `Web`<sup>Optional</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWeb Web { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironmentBackend <a name="Amplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackend {
    string Auth = null,
    Amplifygen3AppPreviewEnvironmentBackendDatabase Database = null,
    Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig DatabaseLogConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth">Auth</a></code> | <code>string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `Auth`<sup>Optional</sup> <a name="Auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth"></a>

```csharp
public string Auth { get; set; }
```

- *Type:* string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `Database`<sup>Optional</sup> <a name="Database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendDatabase Database { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `DatabaseLogConfig`<sup>Optional</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig DatabaseLogConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabase <a name="Amplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendDatabase {
    double BackupRetentionDays = null,
    double MaxBackendCapacityUnits = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>double</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>double</code> | The maximum backend capacity units. |

---

##### `BackupRetentionDays`<sup>Optional</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```csharp
public double BackupRetentionDays { get; set; }
```

- *Type:* double

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `MaxBackendCapacityUnits`<sup>Optional</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```csharp
public double MaxBackendCapacityUnits { get; set; }
```

- *Type:* double

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig {
    Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentEnvironmentVariables {
    string Comment = null,
    string Key = null,
    string Scope = null,
    string Type = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment">Comment</a></code> | <code>string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key">Key</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope">Scope</a></code> | <code>string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type">Type</a></code> | <code>string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value">Value</a></code> | <code>string</code> | The write-only value of the environment variable. |

---

##### `Comment`<sup>Optional</sup> <a name="Comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment"></a>

```csharp
public string Comment { get; set; }
```

- *Type:* string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfig {
    Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig PresetConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `PresetConfig`<sup>Optional</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig PresetConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig {
    string Preset = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset">Preset</a></code> | <code>string</code> | The rollout preset. |

---

##### `Preset`<sup>Optional</sup> <a name="Preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```csharp
public string Preset { get; set; }
```

- *Type:* string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppPreviewEnvironmentNetworkConfig <a name="Amplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentNetworkConfig {
    string BuildNetworkConnectorArn = null,
    string ComputeNetworkConnectorArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `BuildNetworkConnectorArn`<sup>Optional</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```csharp
public string BuildNetworkConnectorArn { get; set; }
```

- *Type:* string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `ComputeNetworkConnectorArn`<sup>Optional</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```csharp
public string ComputeNetworkConnectorArn { get; set; }
```

- *Type:* string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppPreviewEnvironmentSourceConfig <a name="Amplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentSourceConfig {
    Amplifygen3AppPreviewEnvironmentSourceConfigGitSource GitSource = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `GitSource`<sup>Optional</sup> <a name="GitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentSourceConfigGitSource GitSource { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentSourceConfigGitSource {
    string[] BranchMatchPatterns = null,
    string[] DeploymentTriggerEvents = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>string[]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>string[]</code> | The Git events that start a deployment. |

---

##### `BranchMatchPatterns`<sup>Optional</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```csharp
public string[] BranchMatchPatterns { get; set; }
```

- *Type:* string[]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `DeploymentTriggerEvents`<sup>Optional</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```csharp
public string[] DeploymentTriggerEvents { get; set; }
```

- *Type:* string[]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigs <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigs {
    Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig {
    string LogGroupArn = null,
    double SamplingRate = null,
    string Scope = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">Scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `LogGroupArn`<sup>Optional</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; set; }
```

- *Type:* string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Scope = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope">Scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWeb <a name="Amplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWeb {
    Amplifygen3AppPreviewEnvironmentWebAccessLogConfig AccessLogConfig = null,
    Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig EnvironmentAliasConfig = null,
    Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig SkewProtectionConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `AccessLogConfig`<sup>Optional</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfig AccessLogConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `EnvironmentAliasConfig`<sup>Optional</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig EnvironmentAliasConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `SkewProtectionConfig`<sup>Optional</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig SkewProtectionConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfig {
    Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig {
    string RoutingMode = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode">RoutingMode</a></code> | <code>string</code> | The routing mode. |

---

##### `RoutingMode`<sup>Optional</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```csharp
public string RoutingMode { get; set; }
```

- *Type:* string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig {
    double CookieMaxAgeSeconds = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>double</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status">Status</a></code> | <code>string</code> | Whether skew protection is enabled. |

---

##### `CookieMaxAgeSeconds`<sup>Optional</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```csharp
public double CookieMaxAgeSeconds { get; set; }
```

- *Type:* double

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironment <a name="Amplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironment {
    string EnvironmentRoleArn,
    Amplifygen3AppProductionEnvironmentBackend Backend = null,
    string EnvironmentRolePermissionMode = null,
    IResolvable|Amplifygen3AppProductionEnvironmentEnvironmentVariables[] EnvironmentVariables = null,
    Amplifygen3AppProductionEnvironmentGradualRolloutConfig GradualRolloutConfig = null,
    Amplifygen3AppProductionEnvironmentNetworkConfig NetworkConfig = null,
    Amplifygen3AppProductionEnvironmentSourceConfig SourceConfig = null,
    IResolvable|Amplifygen3AppProductionEnvironmentWafLogConfigs[] WafLogConfigs = null,
    Amplifygen3AppProductionEnvironmentWeb Web = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables">EnvironmentVariables</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>[]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs">WafLogConfigs</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>[]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn"></a>

```csharp
public string EnvironmentRoleArn { get; set; }
```

- *Type:* string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `Backend`<sup>Optional</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend"></a>

```csharp
public Amplifygen3AppProductionEnvironmentBackend Backend { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `EnvironmentRolePermissionMode`<sup>Optional</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode"></a>

```csharp
public string EnvironmentRolePermissionMode { get; set; }
```

- *Type:* string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables"></a>

```csharp
public IResolvable|Amplifygen3AppProductionEnvironmentEnvironmentVariables[] EnvironmentVariables { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>[]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `GradualRolloutConfig`<sup>Optional</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentGradualRolloutConfig GradualRolloutConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `NetworkConfig`<sup>Optional</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentNetworkConfig NetworkConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `SourceConfig`<sup>Optional</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentSourceConfig SourceConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `WafLogConfigs`<sup>Optional</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs"></a>

```csharp
public IResolvable|Amplifygen3AppProductionEnvironmentWafLogConfigs[] WafLogConfigs { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>[]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `Web`<sup>Optional</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWeb Web { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppProductionEnvironmentBackend <a name="Amplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentBackend {
    string Auth = null,
    Amplifygen3AppProductionEnvironmentBackendDatabase Database = null,
    Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig DatabaseLogConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth">Auth</a></code> | <code>string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `Auth`<sup>Optional</sup> <a name="Auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth"></a>

```csharp
public string Auth { get; set; }
```

- *Type:* string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `Database`<sup>Optional</sup> <a name="Database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database"></a>

```csharp
public Amplifygen3AppProductionEnvironmentBackendDatabase Database { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `DatabaseLogConfig`<sup>Optional</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig DatabaseLogConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabase <a name="Amplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentBackendDatabase {
    double BackupRetentionDays = null,
    double MaxBackendCapacityUnits = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>double</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>double</code> | The maximum backend capacity units. |

---

##### `BackupRetentionDays`<sup>Optional</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```csharp
public double BackupRetentionDays { get; set; }
```

- *Type:* double

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `MaxBackendCapacityUnits`<sup>Optional</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```csharp
public double MaxBackendCapacityUnits { get; set; }
```

- *Type:* double

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig {
    Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```csharp
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentEnvironmentVariables <a name="Amplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentEnvironmentVariables {
    string Comment = null,
    string Key = null,
    string Scope = null,
    string Type = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment">Comment</a></code> | <code>string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key">Key</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope">Scope</a></code> | <code>string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type">Type</a></code> | <code>string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value">Value</a></code> | <code>string</code> | The write-only value of the environment variable. |

---

##### `Comment`<sup>Optional</sup> <a name="Comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment"></a>

```csharp
public string Comment { get; set; }
```

- *Type:* string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentGradualRolloutConfig {
    Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig PresetConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `PresetConfig`<sup>Optional</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig PresetConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig {
    string Preset = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset">Preset</a></code> | <code>string</code> | The rollout preset. |

---

##### `Preset`<sup>Optional</sup> <a name="Preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```csharp
public string Preset { get; set; }
```

- *Type:* string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppProductionEnvironmentNetworkConfig <a name="Amplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentNetworkConfig {
    string BuildNetworkConnectorArn = null,
    string ComputeNetworkConnectorArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `BuildNetworkConnectorArn`<sup>Optional</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```csharp
public string BuildNetworkConnectorArn { get; set; }
```

- *Type:* string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `ComputeNetworkConnectorArn`<sup>Optional</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```csharp
public string ComputeNetworkConnectorArn { get; set; }
```

- *Type:* string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppProductionEnvironmentSourceConfig <a name="Amplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentSourceConfig {
    Amplifygen3AppProductionEnvironmentSourceConfigGitSource GitSource = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `GitSource`<sup>Optional</sup> <a name="GitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource"></a>

```csharp
public Amplifygen3AppProductionEnvironmentSourceConfigGitSource GitSource { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="Amplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentSourceConfigGitSource {
    string[] BranchMatchPatterns = null,
    string[] DeploymentTriggerEvents = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>string[]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>string[]</code> | The Git events that start a deployment. |

---

##### `BranchMatchPatterns`<sup>Optional</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```csharp
public string[] BranchMatchPatterns { get; set; }
```

- *Type:* string[]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `DeploymentTriggerEvents`<sup>Optional</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```csharp
public string[] DeploymentTriggerEvents { get; set; }
```

- *Type:* string[]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigs <a name="Amplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWafLogConfigs {
    Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig {
    string LogGroupArn = null,
    double SamplingRate = null,
    string Scope = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">Scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `LogGroupArn`<sup>Optional</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; set; }
```

- *Type:* string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Scope = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope">Scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope"></a>

```csharp
public string Scope { get; set; }
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWeb <a name="Amplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWeb {
    Amplifygen3AppProductionEnvironmentWebAccessLogConfig AccessLogConfig = null,
    Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig EnvironmentAliasConfig = null,
    Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig SkewProtectionConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `AccessLogConfig`<sup>Optional</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWebAccessLogConfig AccessLogConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `EnvironmentAliasConfig`<sup>Optional</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig EnvironmentAliasConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `SkewProtectionConfig`<sup>Optional</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig SkewProtectionConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWebAccessLogConfig {
    Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig CloudwatchLogsConfig = null,
    Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config S3Config = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `CloudwatchLogsConfig`<sup>Optional</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig CloudwatchLogsConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `S3Config`<sup>Optional</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config"></a>

```csharp
public Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config S3Config { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config {
    string BucketArn = null,
    double SamplingRate = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status">Status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig {
    string RoutingMode = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode">RoutingMode</a></code> | <code>string</code> | The routing mode. |

---

##### `RoutingMode`<sup>Optional</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```csharp
public string RoutingMode { get; set; }
```

- *Type:* string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig {
    double CookieMaxAgeSeconds = null,
    string Status = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>double</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status">Status</a></code> | <code>string</code> | Whether skew protection is enabled. |

---

##### `CookieMaxAgeSeconds`<sup>Optional</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```csharp
public double CookieMaxAgeSeconds { get; set; }
```

- *Type:* double

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `Status`<sup>Optional</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppSourceConfig <a name="Amplifygen3AppSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfig {
    Amplifygen3AppSourceConfigGitHubSource GitHubSource = null,
    Amplifygen3AppSourceConfigGitLabSource GitLabSource = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource">GitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | A GitHub repository source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource">GitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | A GitLab repository source. |

---

##### `GitHubSource`<sup>Optional</sup> <a name="GitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource"></a>

```csharp
public Amplifygen3AppSourceConfigGitHubSource GitHubSource { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

A GitHub repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source | Amplifygen3App#git_hub_source}

---

##### `GitLabSource`<sup>Optional</sup> <a name="GitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource"></a>

```csharp
public Amplifygen3AppSourceConfigGitLabSource GitLabSource { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

A GitLab repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source | Amplifygen3App#git_lab_source}

---

### Amplifygen3AppSourceConfigGitHubSource <a name="Amplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfigGitHubSource {
    string ProductionBranch = null,
    string RepositoryUrl = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch">ProductionBranch</a></code> | <code>string</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl">RepositoryUrl</a></code> | <code>string</code> | The URL of the repository. |

---

##### `ProductionBranch`<sup>Optional</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch"></a>

```csharp
public string ProductionBranch { get; set; }
```

- *Type:* string

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `RepositoryUrl`<sup>Optional</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl"></a>

```csharp
public string RepositoryUrl { get; set; }
```

- *Type:* string

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppSourceConfigGitLabSource <a name="Amplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfigGitLabSource {
    string Owner = null,
    string ProductionBranch = null,
    string RepositoryUrl = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner">Owner</a></code> | <code>string</code> | The owner of the repository. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch">ProductionBranch</a></code> | <code>string</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl">RepositoryUrl</a></code> | <code>string</code> | The URL of the repository. |

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner"></a>

```csharp
public string Owner { get; set; }
```

- *Type:* string

The owner of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner | Amplifygen3App#owner}

---

##### `ProductionBranch`<sup>Optional</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch"></a>

```csharp
public string ProductionBranch { get; set; }
```

- *Type:* string

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `RepositoryUrl`<sup>Optional</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl"></a>

```csharp
public string RepositoryUrl { get; set; }
```

- *Type:* string

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppTags <a name="Amplifygen3AppTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key">Key</a></code> | <code>string</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value">Value</a></code> | <code>string</code> | The tag value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppWeb <a name="Amplifygen3AppWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppWeb {
    Amplifygen3AppWebBuildConfig BuildConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig">BuildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | How the app's frontend is built. |

---

##### `BuildConfig`<sup>Optional</sup> <a name="BuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig"></a>

```csharp
public Amplifygen3AppWebBuildConfig BuildConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

How the app's frontend is built.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config | Amplifygen3App#build_config}

---

### Amplifygen3AppWebBuildConfig <a name="Amplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppWebBuildConfig {
    string BuildCommand = null,
    string InstallCommand = null,
    string OutputDirectory = null,
    string RootDirectory = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand">BuildCommand</a></code> | <code>string</code> | The command that builds the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand">InstallCommand</a></code> | <code>string</code> | The command that installs dependencies. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory">OutputDirectory</a></code> | <code>string</code> | The directory that the build writes its output to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory">RootDirectory</a></code> | <code>string</code> | The directory, relative to the repository root, that the build runs in. |

---

##### `BuildCommand`<sup>Optional</sup> <a name="BuildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand"></a>

```csharp
public string BuildCommand { get; set; }
```

- *Type:* string

The command that builds the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command | Amplifygen3App#build_command}

---

##### `InstallCommand`<sup>Optional</sup> <a name="InstallCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand"></a>

```csharp
public string InstallCommand { get; set; }
```

- *Type:* string

The command that installs dependencies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command | Amplifygen3App#install_command}

---

##### `OutputDirectory`<sup>Optional</sup> <a name="OutputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory"></a>

```csharp
public string OutputDirectory { get; set; }
```

- *Type:* string

The directory that the build writes its output to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory | Amplifygen3App#output_directory}

---

##### `RootDirectory`<sup>Optional</sup> <a name="RootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory"></a>

```csharp
public string RootDirectory { get; set; }
```

- *Type:* string

The directory, relative to the repository root, that the build runs in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory | Amplifygen3App#root_directory}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3AppBackendOutputReference <a name="Amplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppBackendOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory">ResetMigrationsDirectory</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMigrationsDirectory` <a name="ResetMigrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory"></a>

```csharp
private void ResetMigrationsDirectory()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput">MigrationsDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory">MigrationsDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `MigrationsDirectoryInput`<sup>Optional</sup> <a name="MigrationsDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput"></a>

```csharp
public string MigrationsDirectoryInput { get; }
```

- *Type:* string

---

##### `MigrationsDirectory`<sup>Required</sup> <a name="MigrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```csharp
public string MigrationsDirectory { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppBackend InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---


### Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">ResetBackupRetentionDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">ResetMaxBackendCapacityUnits</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBackupRetentionDays` <a name="ResetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```csharp
private void ResetBackupRetentionDays()
```

##### `ResetMaxBackendCapacityUnits` <a name="ResetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```csharp
private void ResetMaxBackendCapacityUnits()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">BackupRetentionDaysInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">MaxBackendCapacityUnitsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BackupRetentionDaysInput`<sup>Optional</sup> <a name="BackupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```csharp
public double BackupRetentionDaysInput { get; }
```

- *Type:* double

---

##### `MaxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="MaxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```csharp
public double MaxBackendCapacityUnitsInput { get; }
```

- *Type:* double

---

##### `BackupRetentionDays`<sup>Required</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```csharp
public double BackupRetentionDays { get; }
```

- *Type:* double

---

##### `MaxBackendCapacityUnits`<sup>Required</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```csharp
public double MaxBackendCapacityUnits { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabase InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### Amplifygen3AppPreviewEnvironmentBackendOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentBackendOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase">PutDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig">PutDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth">ResetAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase">ResetDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig">ResetDatabaseLogConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDatabase` <a name="PutDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase"></a>

```csharp
private void PutDatabase(Amplifygen3AppPreviewEnvironmentBackendDatabase Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `PutDatabaseLogConfig` <a name="PutDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```csharp
private void PutDatabaseLogConfig(Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `ResetAuth` <a name="ResetAuth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth"></a>

```csharp
private void ResetAuth()
```

##### `ResetDatabase` <a name="ResetDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase"></a>

```csharp
private void ResetDatabase()
```

##### `ResetDatabaseLogConfig` <a name="ResetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```csharp
private void ResetDatabaseLogConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput">AuthInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput">DatabaseInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput">DatabaseLogConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">Auth</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Database`<sup>Required</sup> <a name="Database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference Database { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `DatabaseLogConfig`<sup>Required</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference DatabaseLogConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `AuthInput`<sup>Optional</sup> <a name="AuthInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput"></a>

```csharp
public string AuthInput { get; }
```

- *Type:* string

---

##### `DatabaseInput`<sup>Optional</sup> <a name="DatabaseInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabase DatabaseInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `DatabaseLogConfigInput`<sup>Optional</sup> <a name="DatabaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig DatabaseLogConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `Auth`<sup>Required</sup> <a name="Auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```csharp
public string Auth { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentBackend InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```csharp
private Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment">ResetComment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComment` <a name="ResetComment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```csharp
private void ResetComment()
```

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```csharp
private void ResetScope()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```csharp
private void ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput">CommentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput">ScopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">Comment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CommentInput`<sup>Optional</sup> <a name="CommentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```csharp
public string CommentInput { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```csharp
public string ScopeInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Comment`<sup>Required</sup> <a name="Comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```csharp
public string Comment { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig">PutPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">ResetPresetConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPresetConfig` <a name="PutPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```csharp
private void PutPresetConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `ResetPresetConfig` <a name="ResetPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```csharp
private void ResetPresetConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">PresetConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `PresetConfig`<sup>Required</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference PresetConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `PresetConfigInput`<sup>Optional</sup> <a name="PresetConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig PresetConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">ResetPreset</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPreset` <a name="ResetPreset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```csharp
private void ResetPreset()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">PresetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">Preset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `PresetInput`<sup>Optional</sup> <a name="PresetInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```csharp
public string PresetInput { get; }
```

- *Type:* string

---

##### `Preset`<sup>Required</sup> <a name="Preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```csharp
public string Preset { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">ResetBuildNetworkConnectorArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">ResetComputeNetworkConnectorArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBuildNetworkConnectorArn` <a name="ResetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```csharp
private void ResetBuildNetworkConnectorArn()
```

##### `ResetComputeNetworkConnectorArn` <a name="ResetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```csharp
private void ResetComputeNetworkConnectorArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">BuildNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">ComputeNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BuildNetworkConnectorArnInput`<sup>Optional</sup> <a name="BuildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```csharp
public string BuildNetworkConnectorArnInput { get; }
```

- *Type:* string

---

##### `ComputeNetworkConnectorArnInput`<sup>Optional</sup> <a name="ComputeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```csharp
public string ComputeNetworkConnectorArnInput { get; }
```

- *Type:* string

---

##### `BuildNetworkConnectorArn`<sup>Required</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```csharp
public string BuildNetworkConnectorArn { get; }
```

- *Type:* string

---

##### `ComputeNetworkConnectorArn`<sup>Required</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```csharp
public string ComputeNetworkConnectorArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentNetworkConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### Amplifygen3AppPreviewEnvironmentOutputReference <a name="Amplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend">PutBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables">PutEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig">PutGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig">PutNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig">PutSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs">PutWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb">PutWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend">ResetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode">ResetEnvironmentRolePermissionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables">ResetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig">ResetGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig">ResetNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig">ResetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs">ResetWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb">ResetWeb</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBackend` <a name="PutBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend"></a>

```csharp
private void PutBackend(Amplifygen3AppPreviewEnvironmentBackend Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables"></a>

```csharp
private void PutEnvironmentVariables(IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---

##### `PutGradualRolloutConfig` <a name="PutGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig"></a>

```csharp
private void PutGradualRolloutConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `PutNetworkConfig` <a name="PutNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig"></a>

```csharp
private void PutNetworkConfig(Amplifygen3AppPreviewEnvironmentNetworkConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `PutSourceConfig` <a name="PutSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig"></a>

```csharp
private void PutSourceConfig(Amplifygen3AppPreviewEnvironmentSourceConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `PutWafLogConfigs` <a name="PutWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs"></a>

```csharp
private void PutWafLogConfigs(IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---

##### `PutWeb` <a name="PutWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb"></a>

```csharp
private void PutWeb(Amplifygen3AppPreviewEnvironmentWeb Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `ResetBackend` <a name="ResetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend"></a>

```csharp
private void ResetBackend()
```

##### `ResetEnvironmentRolePermissionMode` <a name="ResetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode"></a>

```csharp
private void ResetEnvironmentRolePermissionMode()
```

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables"></a>

```csharp
private void ResetEnvironmentVariables()
```

##### `ResetGradualRolloutConfig` <a name="ResetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig"></a>

```csharp
private void ResetGradualRolloutConfig()
```

##### `ResetNetworkConfig` <a name="ResetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig"></a>

```csharp
private void ResetNetworkConfig()
```

##### `ResetSourceConfig` <a name="ResetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig"></a>

```csharp
private void ResetSourceConfig()
```

##### `ResetWafLogConfigs` <a name="ResetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs"></a>

```csharp
private void ResetWafLogConfigs()
```

##### `ResetWeb` <a name="ResetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb"></a>

```csharp
private void ResetWeb()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">EnvironmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">EnvironmentName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">WafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput">BackendInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput">EnvironmentRoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput">EnvironmentRolePermissionModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput">GradualRolloutConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput">NetworkConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput">SourceConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput">WafLogConfigsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput">WebInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentBackendOutputReference Backend { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `EnvironmentArn`<sup>Required</sup> <a name="EnvironmentArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```csharp
public string EnvironmentArn { get; }
```

- *Type:* string

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```csharp
public string EnvironmentName { get; }
```

- *Type:* string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList EnvironmentVariables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `GradualRolloutConfig`<sup>Required</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference GradualRolloutConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `NetworkConfig`<sup>Required</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference NetworkConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference SourceConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `WafLogConfigs`<sup>Required</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWafLogConfigsList WafLogConfigs { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebOutputReference Web { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `BackendInput`<sup>Optional</sup> <a name="BackendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentBackend BackendInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `EnvironmentRoleArnInput`<sup>Optional</sup> <a name="EnvironmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput"></a>

```csharp
public string EnvironmentRoleArnInput { get; }
```

- *Type:* string

---

##### `EnvironmentRolePermissionModeInput`<sup>Optional</sup> <a name="EnvironmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput"></a>

```csharp
public string EnvironmentRolePermissionModeInput { get; }
```

- *Type:* string

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] EnvironmentVariablesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---

##### `GradualRolloutConfigInput`<sup>Optional</sup> <a name="GradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfig GradualRolloutConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `NetworkConfigInput`<sup>Optional</sup> <a name="NetworkConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentNetworkConfig NetworkConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `SourceConfigInput`<sup>Optional</sup> <a name="SourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfig SourceConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `WafLogConfigsInput`<sup>Optional</sup> <a name="WafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs[] WafLogConfigsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---

##### `WebInput`<sup>Optional</sup> <a name="WebInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWeb WebInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```csharp
public string EnvironmentRoleArn { get; }
```

- *Type:* string

---

##### `EnvironmentRolePermissionMode`<sup>Required</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```csharp
public string EnvironmentRolePermissionMode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironment InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">ResetBranchMatchPatterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">ResetDeploymentTriggerEvents</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBranchMatchPatterns` <a name="ResetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```csharp
private void ResetBranchMatchPatterns()
```

##### `ResetDeploymentTriggerEvents` <a name="ResetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```csharp
private void ResetDeploymentTriggerEvents()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">BranchMatchPatternsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">DeploymentTriggerEventsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BranchMatchPatternsInput`<sup>Optional</sup> <a name="BranchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```csharp
public string[] BranchMatchPatternsInput { get; }
```

- *Type:* string[]

---

##### `DeploymentTriggerEventsInput`<sup>Optional</sup> <a name="DeploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```csharp
public string[] DeploymentTriggerEventsInput { get; }
```

- *Type:* string[]

---

##### `BranchMatchPatterns`<sup>Required</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```csharp
public string[] BranchMatchPatterns { get; }
```

- *Type:* string[]

---

##### `DeploymentTriggerEvents`<sup>Required</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```csharp
public string[] DeploymentTriggerEvents { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfigGitSource InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource">PutGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource">ResetGitSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitSource` <a name="PutGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource"></a>

```csharp
private void PutGitSource(Amplifygen3AppPreviewEnvironmentSourceConfigGitSource Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `ResetGitSource` <a name="ResetGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource"></a>

```csharp
private void ResetGitSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput">GitSourceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `GitSource`<sup>Required</sup> <a name="GitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference GitSource { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `GitSourceInput`<sup>Optional</sup> <a name="GitSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfigGitSource GitSourceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">ResetLogGroupArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetLogGroupArn` <a name="ResetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```csharp
private void ResetLogGroupArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```csharp
private void ResetSamplingRate()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```csharp
private void ResetScope()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">LogGroupArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">ScopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LogGroupArnInput`<sup>Optional</sup> <a name="LogGroupArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```csharp
public string LogGroupArnInput { get; }
```

- *Type:* string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```csharp
public double SamplingRateInput { get; }
```

- *Type:* double

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```csharp
public string ScopeInput { get; }
```

- *Type:* string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```csharp
private Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">PutCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config">PutS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">ResetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config">ResetS3Config</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCloudwatchLogsConfig` <a name="PutCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```csharp
private void PutCloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `PutS3Config` <a name="PutS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```csharp
private void PutS3Config(Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `ResetCloudwatchLogsConfig` <a name="ResetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```csharp
private void ResetCloudwatchLogsConfig()
```

##### `ResetS3Config` <a name="ResetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```csharp
private void ResetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">CloudwatchLogsConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">S3ConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference CloudwatchLogsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference S3Config { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `CloudwatchLogsConfigInput`<sup>Optional</sup> <a name="CloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig CloudwatchLogsConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `S3ConfigInput`<sup>Optional</sup> <a name="S3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config S3ConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">ResetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```csharp
private void ResetBucketArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```csharp
private void ResetSamplingRate()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```csharp
private void ResetScope()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">ScopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```csharp
public string BucketArnInput { get; }
```

- *Type:* string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```csharp
public double SamplingRateInput { get; }
```

- *Type:* double

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```csharp
public string ScopeInput { get; }
```

- *Type:* string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```csharp
private void ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; }
```

- *Type:* string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```csharp
public double SamplingRateInput { get; }
```

- *Type:* double

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">PutCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config">PutS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">ResetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config">ResetS3Config</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCloudwatchLogsConfig` <a name="PutCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```csharp
private void PutCloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `PutS3Config` <a name="PutS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```csharp
private void PutS3Config(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `ResetCloudwatchLogsConfig` <a name="ResetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```csharp
private void ResetCloudwatchLogsConfig()
```

##### `ResetS3Config` <a name="ResetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```csharp
private void ResetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">CloudwatchLogsConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">S3ConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference CloudwatchLogsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference S3Config { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `CloudwatchLogsConfigInput`<sup>Optional</sup> <a name="CloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig CloudwatchLogsConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `S3ConfigInput`<sup>Optional</sup> <a name="S3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config S3ConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">ResetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```csharp
private void ResetBucketArn()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```csharp
private void ResetSamplingRate()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">SamplingRateInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```csharp
public string BucketArnInput { get; }
```

- *Type:* string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```csharp
public double SamplingRateInput { get; }
```

- *Type:* double

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">ResetRoutingMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRoutingMode` <a name="ResetRoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```csharp
private void ResetRoutingMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">RoutingModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">RoutingMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `RoutingModeInput`<sup>Optional</sup> <a name="RoutingModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```csharp
public string RoutingModeInput { get; }
```

- *Type:* string

---

##### `RoutingMode`<sup>Required</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```csharp
public string RoutingMode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig">PutAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig">PutEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig">PutSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig">ResetAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig">ResetEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig">ResetSkewProtectionConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAccessLogConfig` <a name="PutAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig"></a>

```csharp
private void PutAccessLogConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `PutEnvironmentAliasConfig` <a name="PutEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```csharp
private void PutEnvironmentAliasConfig(Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `PutSkewProtectionConfig` <a name="PutSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```csharp
private void PutSkewProtectionConfig(Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `ResetAccessLogConfig` <a name="ResetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig"></a>

```csharp
private void ResetAccessLogConfig()
```

##### `ResetEnvironmentAliasConfig` <a name="ResetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```csharp
private void ResetEnvironmentAliasConfig()
```

##### `ResetSkewProtectionConfig` <a name="ResetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```csharp
private void ResetSkewProtectionConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput">AccessLogConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput">EnvironmentAliasConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput">SkewProtectionConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessLogConfig`<sup>Required</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference AccessLogConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `EnvironmentAliasConfig`<sup>Required</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference EnvironmentAliasConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `SkewProtectionConfig`<sup>Required</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```csharp
public Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference SkewProtectionConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `AccessLogConfigInput`<sup>Optional</sup> <a name="AccessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfig AccessLogConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `EnvironmentAliasConfigInput`<sup>Optional</sup> <a name="EnvironmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig EnvironmentAliasConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `SkewProtectionConfigInput`<sup>Optional</sup> <a name="SkewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig SkewProtectionConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWeb InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---


### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">ResetCookieMaxAgeSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus">ResetStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCookieMaxAgeSeconds` <a name="ResetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```csharp
private void ResetCookieMaxAgeSeconds()
```

##### `ResetStatus` <a name="ResetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```csharp
private void ResetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">CookieMaxAgeSecondsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="CookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```csharp
public double CookieMaxAgeSecondsInput { get; }
```

- *Type:* double

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `CookieMaxAgeSeconds`<sup>Required</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```csharp
public double CookieMaxAgeSeconds { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### Amplifygen3AppSourceConfigGitHubSourceOutputReference <a name="Amplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfigGitHubSourceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch">ResetProductionBranch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl">ResetRepositoryUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetProductionBranch` <a name="ResetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch"></a>

```csharp
private void ResetProductionBranch()
```

##### `ResetRepositoryUrl` <a name="ResetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl"></a>

```csharp
private void ResetRepositoryUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput">ProductionBranchInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput">RepositoryUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">ProductionBranch</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">RepositoryUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ProductionBranchInput`<sup>Optional</sup> <a name="ProductionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput"></a>

```csharp
public string ProductionBranchInput { get; }
```

- *Type:* string

---

##### `RepositoryUrlInput`<sup>Optional</sup> <a name="RepositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput"></a>

```csharp
public string RepositoryUrlInput { get; }
```

- *Type:* string

---

##### `ProductionBranch`<sup>Required</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```csharp
public string ProductionBranch { get; }
```

- *Type:* string

---

##### `RepositoryUrl`<sup>Required</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```csharp
public string RepositoryUrl { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfigGitHubSource InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---


### Amplifygen3AppSourceConfigGitLabSourceOutputReference <a name="Amplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfigGitLabSourceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner">ResetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch">ResetProductionBranch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl">ResetRepositoryUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner"></a>

```csharp
private void ResetOwner()
```

##### `ResetProductionBranch` <a name="ResetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch"></a>

```csharp
private void ResetProductionBranch()
```

##### `ResetRepositoryUrl` <a name="ResetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl"></a>

```csharp
private void ResetRepositoryUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput">OwnerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput">ProductionBranchInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput">RepositoryUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">Owner</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">ProductionBranch</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">RepositoryUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput"></a>

```csharp
public string OwnerInput { get; }
```

- *Type:* string

---

##### `ProductionBranchInput`<sup>Optional</sup> <a name="ProductionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput"></a>

```csharp
public string ProductionBranchInput { get; }
```

- *Type:* string

---

##### `RepositoryUrlInput`<sup>Optional</sup> <a name="RepositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput"></a>

```csharp
public string RepositoryUrlInput { get; }
```

- *Type:* string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```csharp
public string Owner { get; }
```

- *Type:* string

---

##### `ProductionBranch`<sup>Required</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```csharp
public string ProductionBranch { get; }
```

- *Type:* string

---

##### `RepositoryUrl`<sup>Required</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```csharp
public string RepositoryUrl { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfigGitLabSource InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---


### Amplifygen3AppSourceConfigOutputReference <a name="Amplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppSourceConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource">PutGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource">PutGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource">ResetGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource">ResetGitLabSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitHubSource` <a name="PutGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource"></a>

```csharp
private void PutGitHubSource(Amplifygen3AppSourceConfigGitHubSource Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `PutGitLabSource` <a name="PutGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource"></a>

```csharp
private void PutGitLabSource(Amplifygen3AppSourceConfigGitLabSource Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `ResetGitHubSource` <a name="ResetGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource"></a>

```csharp
private void ResetGitHubSource()
```

##### `ResetGitLabSource` <a name="ResetGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource"></a>

```csharp
private void ResetGitLabSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource">GitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource">GitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput">GitHubSourceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput">GitLabSourceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `GitHubSource`<sup>Required</sup> <a name="GitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```csharp
public Amplifygen3AppSourceConfigGitHubSourceOutputReference GitHubSource { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `GitLabSource`<sup>Required</sup> <a name="GitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```csharp
public Amplifygen3AppSourceConfigGitLabSourceOutputReference GitLabSource { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `GitHubSourceInput`<sup>Optional</sup> <a name="GitHubSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfigGitHubSource GitHubSourceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `GitLabSourceInput`<sup>Optional</sup> <a name="GitLabSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfigGitLabSource GitLabSourceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppSourceConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---


### Amplifygen3AppTagsList <a name="Amplifygen3AppTagsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get"></a>

```csharp
private Amplifygen3AppTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---


### Amplifygen3AppTagsOutputReference <a name="Amplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>

---


### Amplifygen3AppWebBuildConfigOutputReference <a name="Amplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppWebBuildConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand">ResetBuildCommand</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand">ResetInstallCommand</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory">ResetOutputDirectory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory">ResetRootDirectory</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBuildCommand` <a name="ResetBuildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand"></a>

```csharp
private void ResetBuildCommand()
```

##### `ResetInstallCommand` <a name="ResetInstallCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand"></a>

```csharp
private void ResetInstallCommand()
```

##### `ResetOutputDirectory` <a name="ResetOutputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory"></a>

```csharp
private void ResetOutputDirectory()
```

##### `ResetRootDirectory` <a name="ResetRootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory"></a>

```csharp
private void ResetRootDirectory()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput">BuildCommandInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput">InstallCommandInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput">OutputDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput">RootDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand">BuildCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand">InstallCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">OutputDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">RootDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BuildCommandInput`<sup>Optional</sup> <a name="BuildCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput"></a>

```csharp
public string BuildCommandInput { get; }
```

- *Type:* string

---

##### `InstallCommandInput`<sup>Optional</sup> <a name="InstallCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput"></a>

```csharp
public string InstallCommandInput { get; }
```

- *Type:* string

---

##### `OutputDirectoryInput`<sup>Optional</sup> <a name="OutputDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput"></a>

```csharp
public string OutputDirectoryInput { get; }
```

- *Type:* string

---

##### `RootDirectoryInput`<sup>Optional</sup> <a name="RootDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput"></a>

```csharp
public string RootDirectoryInput { get; }
```

- *Type:* string

---

##### `BuildCommand`<sup>Required</sup> <a name="BuildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```csharp
public string BuildCommand { get; }
```

- *Type:* string

---

##### `InstallCommand`<sup>Required</sup> <a name="InstallCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```csharp
public string InstallCommand { get; }
```

- *Type:* string

---

##### `OutputDirectory`<sup>Required</sup> <a name="OutputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```csharp
public string OutputDirectory { get; }
```

- *Type:* string

---

##### `RootDirectory`<sup>Required</sup> <a name="RootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```csharp
public string RootDirectory { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppWebBuildConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---


### Amplifygen3AppWebOutputReference <a name="Amplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3AppWebOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig">PutBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig">ResetBuildConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBuildConfig` <a name="PutBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig"></a>

```csharp
private void PutBuildConfig(Amplifygen3AppWebBuildConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `ResetBuildConfig` <a name="ResetBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig"></a>

```csharp
private void ResetBuildConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig">BuildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput">BuildConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BuildConfig`<sup>Required</sup> <a name="BuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig"></a>

```csharp
public Amplifygen3AppWebBuildConfigOutputReference BuildConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a>

---

##### `BuildConfigInput`<sup>Optional</sup> <a name="BuildConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput"></a>

```csharp
public IResolvable|Amplifygen3AppWebBuildConfig BuildConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3AppWeb InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---



