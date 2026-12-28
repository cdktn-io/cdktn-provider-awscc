# `amplifygen3IntegrationConfiguration` Submodule <a name="`amplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3IntegrationConfiguration <a name="Amplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfiguration(Construct Scope, string Id, Amplifygen3IntegrationConfigurationConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig">Amplifygen3IntegrationConfigurationConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.config"></a>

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

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEnvironmentVariables` <a name="PutEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables"></a>

```csharp
private void PutEnvironmentVariables(IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---

##### `PutResourceConfiguration` <a name="PutResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration"></a>

```csharp
private void PutResourceConfiguration(Amplifygen3IntegrationConfigurationResourceConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags"></a>

```csharp
private void PutTags(IResolvable|Amplifygen3IntegrationConfigurationTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---

##### `ResetEnvironmentVariables` <a name="ResetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables"></a>

```csharp
private void ResetEnvironmentVariables()
```

##### `ResetResourceConfiguration` <a name="ResetResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration"></a>

```csharp
private void ResetResourceConfiguration()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags"></a>

```csharp
private void ResetTags()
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

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3IntegrationConfiguration.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3IntegrationConfiguration.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3IntegrationConfiguration.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3IntegrationConfiguration.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn">IntegrationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration">ResourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput">EnvironmentVariablesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput">IntegrationNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput">IntegrationTypeIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput">ResourceConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName">IntegrationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId">IntegrationTypeId</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```csharp
public Amplifygen3IntegrationConfigurationEnvironmentVariablesList EnvironmentVariables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `IntegrationArn`<sup>Required</sup> <a name="IntegrationArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn"></a>

```csharp
public string IntegrationArn { get; }
```

- *Type:* string

---

##### `ResourceConfiguration`<sup>Required</sup> <a name="ResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference ResourceConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags"></a>

```csharp
public Amplifygen3IntegrationConfigurationTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a>

---

##### `EnvironmentVariablesInput`<sup>Optional</sup> <a name="EnvironmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables[] EnvironmentVariablesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---

##### `IntegrationNameInput`<sup>Optional</sup> <a name="IntegrationNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput"></a>

```csharp
public string IntegrationNameInput { get; }
```

- *Type:* string

---

##### `IntegrationTypeIdInput`<sup>Optional</sup> <a name="IntegrationTypeIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput"></a>

```csharp
public string IntegrationTypeIdInput { get; }
```

- *Type:* string

---

##### `ResourceConfigurationInput`<sup>Optional</sup> <a name="ResourceConfigurationInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfiguration ResourceConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---

##### `IntegrationName`<sup>Required</sup> <a name="IntegrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName"></a>

```csharp
public string IntegrationName { get; }
```

- *Type:* string

---

##### `IntegrationTypeId`<sup>Required</sup> <a name="IntegrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```csharp
public string IntegrationTypeId { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3IntegrationConfigurationConfig <a name="Amplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string IntegrationName,
    string IntegrationTypeId,
    IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables[] EnvironmentVariables = null,
    Amplifygen3IntegrationConfigurationResourceConfiguration ResourceConfiguration = null,
    IResolvable|Amplifygen3IntegrationConfigurationTags[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName">IntegrationName</a></code> | <code>string</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId">IntegrationTypeId</a></code> | <code>string</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables">EnvironmentVariables</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration">ResourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | The tags to apply to the integration configuration. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `IntegrationName`<sup>Required</sup> <a name="IntegrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName"></a>

```csharp
public string IntegrationName { get; set; }
```

- *Type:* string

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `IntegrationTypeId`<sup>Required</sup> <a name="IntegrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId"></a>

```csharp
public string IntegrationTypeId { get; set; }
```

- *Type:* string

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `EnvironmentVariables`<sup>Optional</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables[] EnvironmentVariables { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `ResourceConfiguration`<sup>Optional</sup> <a name="ResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfiguration ResourceConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

### Amplifygen3IntegrationConfigurationEnvironmentVariables <a name="Amplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationEnvironmentVariables {
    string Key = null,
    string KeyOverride = null,
    string Type = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key">Key</a></code> | <code>string</code> | The name of a variable the integration type provides. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride">KeyOverride</a></code> | <code>string</code> | The name that connected apps see the variable as, in place of Key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type">Type</a></code> | <code>string</code> | Whether a custom integration's variable value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value">Value</a></code> | <code>string</code> | The value of a custom integration's variable. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The name of a variable the integration type provides.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `KeyOverride`<sup>Optional</sup> <a name="KeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride"></a>

```csharp
public string KeyOverride { get; set; }
```

- *Type:* string

The name that connected apps see the variable as, in place of Key.

Must differ from Key. Required for integration types other than custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override | Amplifygen3IntegrationConfiguration#key_override}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type"></a>

```csharp
public string Type { get; set; }
```

- *Type:* string

Whether a custom integration's variable value is plaintext or sensitive.

Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type | Amplifygen3IntegrationConfiguration#type}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value of a custom integration's variable.

Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

### Amplifygen3IntegrationConfigurationResourceConfiguration <a name="Amplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfiguration {
    Amplifygen3IntegrationConfigurationResourceConfigurationBedrock Bedrock = null,
    Amplifygen3IntegrationConfigurationResourceConfigurationCustom Custom = null,
    Amplifygen3IntegrationConfigurationResourceConfigurationDsql Dsql = null,
    Amplifygen3IntegrationConfigurationResourceConfigurationS3 S3 = null
};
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

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationBedrock Bedrock { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

##### `Custom`<sup>Optional</sup> <a name="Custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationCustom Custom { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

##### `Dsql`<sup>Optional</sup> <a name="Dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationDsql Dsql { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationS3 S3 { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationBedrock {
    string ModelId = null,
    string RegionName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId">ModelId</a></code> | <code>string</code> | The ID of the foundation model or system-defined inference profile. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName">RegionName</a></code> | <code>string</code> | The Region that apps invoke Amazon Bedrock in. |

---

##### `ModelId`<sup>Optional</sup> <a name="ModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId"></a>

```csharp
public string ModelId { get; set; }
```

- *Type:* string

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

##### `RegionName`<sup>Optional</sup> <a name="RegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName"></a>

```csharp
public string RegionName { get; set; }
```

- *Type:* string

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationCustom {
    string ResourceArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn">ResourceArn</a></code> | <code>string</code> | The ARN of the custom resource, when the target is ARN-addressable. |

---

##### `ResourceArn`<sup>Optional</sup> <a name="ResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn"></a>

```csharp
public string ResourceArn { get; set; }
```

- *Type:* string

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationDsql {
    string ClusterArn = null,
    string DatabaseUser = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn">ClusterArn</a></code> | <code>string</code> | The ARN of the Aurora DSQL cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser">DatabaseUser</a></code> | <code>string</code> | The database user that apps connect as. |

---

##### `ClusterArn`<sup>Optional</sup> <a name="ClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn"></a>

```csharp
public string ClusterArn { get; set; }
```

- *Type:* string

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

##### `DatabaseUser`<sup>Optional</sup> <a name="DatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser"></a>

```csharp
public string DatabaseUser { get; set; }
```

- *Type:* string

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationS3 {
    string BucketArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn">BucketArn</a></code> | <code>string</code> | The ARN of the Amazon S3 bucket. |

---

##### `BucketArn`<sup>Optional</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn"></a>

```csharp
public string BucketArn { get; set; }
```

- *Type:* string

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

### Amplifygen3IntegrationConfigurationTags <a name="Amplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key">Key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value">Value</a></code> | <code>string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationEnvironmentVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```csharp
private Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>[]

---


### Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetKeyOverride` <a name="ResetKeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride"></a>

```csharp
private void ResetKeyOverride()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType"></a>

```csharp
private void ResetType()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput">KeyOverrideInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput">TypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">KeyOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `KeyOverrideInput`<sup>Optional</sup> <a name="KeyOverrideInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput"></a>

```csharp
public string KeyOverrideInput { get; }
```

- *Type:* string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput"></a>

```csharp
public string TypeInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `KeyOverride`<sup>Required</sup> <a name="KeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```csharp
public string KeyOverride { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetModelId` <a name="ResetModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId"></a>

```csharp
private void ResetModelId()
```

##### `ResetRegionName` <a name="ResetRegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName"></a>

```csharp
private void ResetRegionName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput">ModelIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput">RegionNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">ModelId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">RegionName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ModelIdInput`<sup>Optional</sup> <a name="ModelIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput"></a>

```csharp
public string ModelIdInput { get; }
```

- *Type:* string

---

##### `RegionNameInput`<sup>Optional</sup> <a name="RegionNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput"></a>

```csharp
public string RegionNameInput { get; }
```

- *Type:* string

---

##### `ModelId`<sup>Required</sup> <a name="ModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```csharp
public string ModelId { get; }
```

- *Type:* string

---

##### `RegionName`<sup>Required</sup> <a name="RegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```csharp
public string RegionName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationBedrock InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceArn` <a name="ResetResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn"></a>

```csharp
private void ResetResourceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput">ResourceArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">ResourceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ResourceArnInput`<sup>Optional</sup> <a name="ResourceArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput"></a>

```csharp
public string ResourceArnInput { get; }
```

- *Type:* string

---

##### `ResourceArn`<sup>Required</sup> <a name="ResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```csharp
public string ResourceArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationCustom InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetClusterArn` <a name="ResetClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn"></a>

```csharp
private void ResetClusterArn()
```

##### `ResetDatabaseUser` <a name="ResetDatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser"></a>

```csharp
private void ResetDatabaseUser()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput">ClusterArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput">DatabaseUserInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">ClusterArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">DatabaseUser</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ClusterArnInput`<sup>Optional</sup> <a name="ClusterArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput"></a>

```csharp
public string ClusterArnInput { get; }
```

- *Type:* string

---

##### `DatabaseUserInput`<sup>Optional</sup> <a name="DatabaseUserInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput"></a>

```csharp
public string DatabaseUserInput { get; }
```

- *Type:* string

---

##### `ClusterArn`<sup>Required</sup> <a name="ClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```csharp
public string ClusterArn { get; }
```

- *Type:* string

---

##### `DatabaseUser`<sup>Required</sup> <a name="DatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```csharp
public string DatabaseUser { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationDsql InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBedrock` <a name="PutBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock"></a>

```csharp
private void PutBedrock(Amplifygen3IntegrationConfigurationResourceConfigurationBedrock Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `PutCustom` <a name="PutCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom"></a>

```csharp
private void PutCustom(Amplifygen3IntegrationConfigurationResourceConfigurationCustom Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `PutDsql` <a name="PutDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql"></a>

```csharp
private void PutDsql(Amplifygen3IntegrationConfigurationResourceConfigurationDsql Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `PutS3` <a name="PutS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3"></a>

```csharp
private void PutS3(Amplifygen3IntegrationConfigurationResourceConfigurationS3 Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `ResetBedrock` <a name="ResetBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock"></a>

```csharp
private void ResetBedrock()
```

##### `ResetCustom` <a name="ResetCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom"></a>

```csharp
private void ResetCustom()
```

##### `ResetDsql` <a name="ResetDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql"></a>

```csharp
private void ResetDsql()
```

##### `ResetS3` <a name="ResetS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3"></a>

```csharp
private void ResetS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">Bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">Dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput">BedrockInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput">CustomInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput">DsqlInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input">S3Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Bedrock`<sup>Required</sup> <a name="Bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference Bedrock { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `Custom`<sup>Required</sup> <a name="Custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference Custom { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `Dsql`<sup>Required</sup> <a name="Dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference Dsql { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `S3`<sup>Required</sup> <a name="S3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```csharp
public Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference S3 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `BedrockInput`<sup>Optional</sup> <a name="BedrockInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationBedrock BedrockInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `CustomInput`<sup>Optional</sup> <a name="CustomInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationCustom CustomInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `DsqlInput`<sup>Optional</sup> <a name="DsqlInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationDsql DsqlInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `S3Input`<sup>Optional</sup> <a name="S3Input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationS3 S3Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBucketArn` <a name="ResetBucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn"></a>

```csharp
private void ResetBucketArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput">BucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArnInput`<sup>Optional</sup> <a name="BucketArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput"></a>

```csharp
public string BucketArnInput { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationS3 InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### Amplifygen3IntegrationConfigurationTagsList <a name="Amplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get"></a>

```csharp
private Amplifygen3IntegrationConfigurationTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>[]

---


### Amplifygen3IntegrationConfigurationTagsOutputReference <a name="Amplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3IntegrationConfigurationTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3IntegrationConfigurationTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>

---



