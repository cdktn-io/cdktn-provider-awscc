# `credentialbrokerCredentialProviderPool` Submodule <a name="`credentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CredentialbrokerCredentialProviderPool <a name="CredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPool(Construct Scope, string Id, CredentialbrokerCredentialProviderPoolConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration">PutEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration">PutIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration">ResetEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration">ResetIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEncryptionConfiguration` <a name="PutEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration"></a>

```csharp
private void PutEncryptionConfiguration(CredentialbrokerCredentialProviderPoolEncryptionConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `PutIdentityCenterConfiguration` <a name="PutIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration"></a>

```csharp
private void PutIdentityCenterConfiguration(CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags"></a>

```csharp
private void PutTags(IResolvable|CredentialbrokerCredentialProviderPoolTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---

##### `ResetEncryptionConfiguration` <a name="ResetEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration"></a>

```csharp
private void ResetEncryptionConfiguration()
```

##### `ResetIdentityCenterConfiguration` <a name="ResetIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration"></a>

```csharp
private void ResetIdentityCenterConfiguration()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CredentialbrokerCredentialProviderPool.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CredentialbrokerCredentialProviderPool.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CredentialbrokerCredentialProviderPool.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

CredentialbrokerCredentialProviderPool.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CredentialbrokerCredentialProviderPool to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the CredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">CredentialProviderPoolArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">CredentialProviderPoolIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration">EncryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">IdentityCenterApplicationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">IdentityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput">EncryptionConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput">IdentityCenterConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `CredentialProviderPoolArn`<sup>Required</sup> <a name="CredentialProviderPoolArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```csharp
public string CredentialProviderPoolArn { get; }
```

- *Type:* string

---

##### `CredentialProviderPoolIdentifier`<sup>Required</sup> <a name="CredentialProviderPoolIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```csharp
public string CredentialProviderPoolIdentifier { get; }
```

- *Type:* string

---

##### `EncryptionConfiguration`<sup>Required</sup> <a name="EncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```csharp
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference EncryptionConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `IdentityCenterApplicationArn`<sup>Required</sup> <a name="IdentityCenterApplicationArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```csharp
public string IdentityCenterApplicationArn { get; }
```

- *Type:* string

---

##### `IdentityCenterConfiguration`<sup>Required</sup> <a name="IdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```csharp
public CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference IdentityCenterConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags"></a>

```csharp
public CredentialbrokerCredentialProviderPoolTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `EncryptionConfigurationInput`<sup>Optional</sup> <a name="EncryptionConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfiguration EncryptionConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `IdentityCenterConfigurationInput`<sup>Optional</sup> <a name="IdentityCenterConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration IdentityCenterConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialProviderPoolConfig <a name="CredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    CredentialbrokerCredentialProviderPoolEncryptionConfiguration EncryptionConfiguration = null,
    CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration IdentityCenterConfiguration = null,
    IResolvable|CredentialbrokerCredentialProviderPoolTags[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name">Name</a></code> | <code>string</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration">EncryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration">IdentityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `EncryptionConfiguration`<sup>Optional</sup> <a name="EncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration"></a>

```csharp
public CredentialbrokerCredentialProviderPoolEncryptionConfiguration EncryptionConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `IdentityCenterConfiguration`<sup>Optional</sup> <a name="IdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration"></a>

```csharp
public CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration IdentityCenterConfiguration { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

### CredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="CredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolEncryptionConfiguration {
    CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged CustomerManaged = null,
    string ServiceManaged = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged">CustomerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed \| CredentialbrokerCredentialProviderPool#customer_managed}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged">ServiceManaged</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed \| CredentialbrokerCredentialProviderPool#service_managed}. |

---

##### `CustomerManaged`<sup>Optional</sup> <a name="CustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged"></a>

```csharp
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged CustomerManaged { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

##### `ServiceManaged`<sup>Optional</sup> <a name="ServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged"></a>

```csharp
public string ServiceManaged { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged {
    string KmsKeyIdentifier = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier">KmsKeyIdentifier</a></code> | <code>string</code> | The ARN of the customer managed AWS KMS key. |

---

##### `KmsKeyIdentifier`<sup>Optional</sup> <a name="KmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier"></a>

```csharp
public string KmsKeyIdentifier { get; set; }
```

- *Type:* string

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

### CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration {
    string IdcInstanceArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn">IdcInstanceArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn \| CredentialbrokerCredentialProviderPool#idc_instance_arn}. |

---

##### `IdcInstanceArn`<sup>Optional</sup> <a name="IdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn"></a>

```csharp
public string IdcInstanceArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

### CredentialbrokerCredentialProviderPoolTags <a name="CredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key">Key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value">Value</a></code> | <code>string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key | CredentialbrokerCredentialProviderPool#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value | CredentialbrokerCredentialProviderPool#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier">ResetKmsKeyIdentifier</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKmsKeyIdentifier` <a name="ResetKmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier"></a>

```csharp
private void ResetKmsKeyIdentifier()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput">KmsKeyIdentifierInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">KmsKeyIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KmsKeyIdentifierInput`<sup>Optional</sup> <a name="KmsKeyIdentifierInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput"></a>

```csharp
public string KmsKeyIdentifierInput { get; }
```

- *Type:* string

---

##### `KmsKeyIdentifier`<sup>Required</sup> <a name="KmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```csharp
public string KmsKeyIdentifier { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged">PutCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged">ResetCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged">ResetServiceManaged</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCustomerManaged` <a name="PutCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged"></a>

```csharp
private void PutCustomerManaged(CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `ResetCustomerManaged` <a name="ResetCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged"></a>

```csharp
private void ResetCustomerManaged()
```

##### `ResetServiceManaged` <a name="ResetServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged"></a>

```csharp
private void ResetServiceManaged()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">CustomerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput">CustomerManagedInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput">ServiceManagedInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">ServiceManaged</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CustomerManaged`<sup>Required</sup> <a name="CustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```csharp
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference CustomerManaged { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `CustomerManagedInput`<sup>Optional</sup> <a name="CustomerManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged CustomerManagedInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `ServiceManagedInput`<sup>Optional</sup> <a name="ServiceManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput"></a>

```csharp
public string ServiceManagedInput { get; }
```

- *Type:* string

---

##### `ServiceManaged`<sup>Required</sup> <a name="ServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```csharp
public string ServiceManaged { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn">ResetIdcInstanceArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIdcInstanceArn` <a name="ResetIdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn"></a>

```csharp
private void ResetIdcInstanceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput">IdcInstanceArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">IdcInstanceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `IdcInstanceArnInput`<sup>Optional</sup> <a name="IdcInstanceArnInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput"></a>

```csharp
public string IdcInstanceArnInput { get; }
```

- *Type:* string

---

##### `IdcInstanceArn`<sup>Required</sup> <a name="IdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```csharp
public string IdcInstanceArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolTagsList <a name="CredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get"></a>

```csharp
private CredentialbrokerCredentialProviderPoolTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>[]

---


### CredentialbrokerCredentialProviderPoolTagsOutputReference <a name="CredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new CredentialbrokerCredentialProviderPoolTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|CredentialbrokerCredentialProviderPoolTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>

---



