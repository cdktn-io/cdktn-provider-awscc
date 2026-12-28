# `ecrPublicPremiumRepository` Submodule <a name="`ecrPublicPremiumRepository` Submodule" id="@cdktn/provider-awscc.ecrPublicPremiumRepository"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPublicPremiumRepository <a name="EcrPublicPremiumRepository" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository | awscc_ecr_public_premium_repository}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepository(Construct Scope, string Id, EcrPublicPremiumRepositoryConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData">PutRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData">ResetRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText">ResetRepositoryPolicyText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState">ResetState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutRepositoryCatalogData` <a name="PutRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData"></a>

```csharp
private void PutRepositoryCatalogData(EcrPublicPremiumRepositoryRepositoryCatalogData Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags"></a>

```csharp
private void PutTags(IResolvable|EcrPublicPremiumRepositoryTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---

##### `ResetRepositoryCatalogData` <a name="ResetRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData"></a>

```csharp
private void ResetRepositoryCatalogData()
```

##### `ResetRepositoryPolicyText` <a name="ResetRepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText"></a>

```csharp
private void ResetRepositoryPolicyText()
```

##### `ResetState` <a name="ResetState" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState"></a>

```csharp
private void ResetState()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

EcrPublicPremiumRepository.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

EcrPublicPremiumRepository.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

EcrPublicPremiumRepository.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

EcrPublicPremiumRepository.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the EcrPublicPremiumRepository to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing EcrPublicPremiumRepository that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the EcrPublicPremiumRepository to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData">RepositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri">RepositoryUri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput">MarketplaceProductsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput">RepositoryCatalogDataInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput">RepositoryNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput">RepositoryPolicyTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput">StateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts">MarketplaceProducts</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName">RepositoryName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText">RepositoryPolicyText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state">State</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `RepositoryCatalogData`<sup>Required</sup> <a name="RepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData"></a>

```csharp
public EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference RepositoryCatalogData { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a>

---

##### `RepositoryUri`<sup>Required</sup> <a name="RepositoryUri" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri"></a>

```csharp
public string RepositoryUri { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags"></a>

```csharp
public EcrPublicPremiumRepositoryTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a>

---

##### `MarketplaceProductsInput`<sup>Optional</sup> <a name="MarketplaceProductsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput"></a>

```csharp
public string[] MarketplaceProductsInput { get; }
```

- *Type:* string[]

---

##### `RepositoryCatalogDataInput`<sup>Optional</sup> <a name="RepositoryCatalogDataInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryRepositoryCatalogData RepositoryCatalogDataInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `RepositoryNameInput`<sup>Optional</sup> <a name="RepositoryNameInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput"></a>

```csharp
public string RepositoryNameInput { get; }
```

- *Type:* string

---

##### `RepositoryPolicyTextInput`<sup>Optional</sup> <a name="RepositoryPolicyTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput"></a>

```csharp
public string RepositoryPolicyTextInput { get; }
```

- *Type:* string

---

##### `StateInput`<sup>Optional</sup> <a name="StateInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput"></a>

```csharp
public string StateInput { get; }
```

- *Type:* string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---

##### `MarketplaceProducts`<sup>Required</sup> <a name="MarketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts"></a>

```csharp
public string[] MarketplaceProducts { get; }
```

- *Type:* string[]

---

##### `RepositoryName`<sup>Required</sup> <a name="RepositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName"></a>

```csharp
public string RepositoryName { get; }
```

- *Type:* string

---

##### `RepositoryPolicyText`<sup>Required</sup> <a name="RepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText"></a>

```csharp
public string RepositoryPolicyText { get; }
```

- *Type:* string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state"></a>

```csharp
public string State { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPublicPremiumRepositoryConfig <a name="EcrPublicPremiumRepositoryConfig" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string[] MarketplaceProducts,
    string RepositoryName,
    EcrPublicPremiumRepositoryRepositoryCatalogData RepositoryCatalogData = null,
    string RepositoryPolicyText = null,
    string State = null,
    IResolvable|EcrPublicPremiumRepositoryTags[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts">MarketplaceProducts</a></code> | <code>string[]</code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName">RepositoryName</a></code> | <code>string</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData">RepositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText">RepositoryPolicyText</a></code> | <code>string</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state">State</a></code> | <code>string</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | An array of key-value pairs to apply to this resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `MarketplaceProducts`<sup>Required</sup> <a name="MarketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts"></a>

```csharp
public string[] MarketplaceProducts { get; set; }
```

- *Type:* string[]

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `RepositoryName`<sup>Required</sup> <a name="RepositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName"></a>

```csharp
public string RepositoryName { get; set; }
```

- *Type:* string

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `RepositoryCatalogData`<sup>Optional</sup> <a name="RepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData"></a>

```csharp
public EcrPublicPremiumRepositoryRepositoryCatalogData RepositoryCatalogData { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `RepositoryPolicyText`<sup>Optional</sup> <a name="RepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText"></a>

```csharp
public string RepositoryPolicyText { get; set; }
```

- *Type:* string

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `State`<sup>Optional</sup> <a name="State" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state"></a>

```csharp
public string State { get; set; }
```

- *Type:* string

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

### EcrPublicPremiumRepositoryRepositoryCatalogData <a name="EcrPublicPremiumRepositoryRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryRepositoryCatalogData {
    string AboutText = null,
    string[] Architectures = null,
    string[] Categories = null,
    string[] OperatingSystems = null,
    string RepositoryDescription = null,
    string UsageText = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText">AboutText</a></code> | <code>string</code> | Provide a detailed description of the repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures">Architectures</a></code> | <code>string[]</code> | Select the system architectures that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories">Categories</a></code> | <code>string[]</code> | Select up to three categories that describe the images in your repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems">OperatingSystems</a></code> | <code>string[]</code> | Select the operating systems that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription">RepositoryDescription</a></code> | <code>string</code> | The description of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText">UsageText</a></code> | <code>string</code> | Provide detailed information about how to use the images in the repository. |

---

##### `AboutText`<sup>Optional</sup> <a name="AboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText"></a>

```csharp
public string AboutText { get; set; }
```

- *Type:* string

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

##### `Architectures`<sup>Optional</sup> <a name="Architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures"></a>

```csharp
public string[] Architectures { get; set; }
```

- *Type:* string[]

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

##### `Categories`<sup>Optional</sup> <a name="Categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories"></a>

```csharp
public string[] Categories { get; set; }
```

- *Type:* string[]

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

##### `OperatingSystems`<sup>Optional</sup> <a name="OperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems"></a>

```csharp
public string[] OperatingSystems { get; set; }
```

- *Type:* string[]

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

##### `RepositoryDescription`<sup>Optional</sup> <a name="RepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription"></a>

```csharp
public string RepositoryDescription { get; set; }
```

- *Type:* string

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

##### `UsageText`<sup>Optional</sup> <a name="UsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText"></a>

```csharp
public string UsageText { get; set; }
```

- *Type:* string

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

### EcrPublicPremiumRepositoryTags <a name="EcrPublicPremiumRepositoryTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key">Key</a></code> | <code>string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value">Value</a></code> | <code>string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key | EcrPublicPremiumRepository#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value | EcrPublicPremiumRepository#value}

---

## Classes <a name="Classes" id="Classes"></a>

### EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference <a name="EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText">ResetAboutText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures">ResetArchitectures</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories">ResetCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems">ResetOperatingSystems</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription">ResetRepositoryDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText">ResetUsageText</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAboutText` <a name="ResetAboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText"></a>

```csharp
private void ResetAboutText()
```

##### `ResetArchitectures` <a name="ResetArchitectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures"></a>

```csharp
private void ResetArchitectures()
```

##### `ResetCategories` <a name="ResetCategories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories"></a>

```csharp
private void ResetCategories()
```

##### `ResetOperatingSystems` <a name="ResetOperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems"></a>

```csharp
private void ResetOperatingSystems()
```

##### `ResetRepositoryDescription` <a name="ResetRepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription"></a>

```csharp
private void ResetRepositoryDescription()
```

##### `ResetUsageText` <a name="ResetUsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText"></a>

```csharp
private void ResetUsageText()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput">AboutTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput">ArchitecturesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput">CategoriesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput">OperatingSystemsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput">RepositoryDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput">UsageTextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText">AboutText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures">Architectures</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories">Categories</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems">OperatingSystems</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription">RepositoryDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText">UsageText</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AboutTextInput`<sup>Optional</sup> <a name="AboutTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput"></a>

```csharp
public string AboutTextInput { get; }
```

- *Type:* string

---

##### `ArchitecturesInput`<sup>Optional</sup> <a name="ArchitecturesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput"></a>

```csharp
public string[] ArchitecturesInput { get; }
```

- *Type:* string[]

---

##### `CategoriesInput`<sup>Optional</sup> <a name="CategoriesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput"></a>

```csharp
public string[] CategoriesInput { get; }
```

- *Type:* string[]

---

##### `OperatingSystemsInput`<sup>Optional</sup> <a name="OperatingSystemsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput"></a>

```csharp
public string[] OperatingSystemsInput { get; }
```

- *Type:* string[]

---

##### `RepositoryDescriptionInput`<sup>Optional</sup> <a name="RepositoryDescriptionInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput"></a>

```csharp
public string RepositoryDescriptionInput { get; }
```

- *Type:* string

---

##### `UsageTextInput`<sup>Optional</sup> <a name="UsageTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput"></a>

```csharp
public string UsageTextInput { get; }
```

- *Type:* string

---

##### `AboutText`<sup>Required</sup> <a name="AboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText"></a>

```csharp
public string AboutText { get; }
```

- *Type:* string

---

##### `Architectures`<sup>Required</sup> <a name="Architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures"></a>

```csharp
public string[] Architectures { get; }
```

- *Type:* string[]

---

##### `Categories`<sup>Required</sup> <a name="Categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories"></a>

```csharp
public string[] Categories { get; }
```

- *Type:* string[]

---

##### `OperatingSystems`<sup>Required</sup> <a name="OperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems"></a>

```csharp
public string[] OperatingSystems { get; }
```

- *Type:* string[]

---

##### `RepositoryDescription`<sup>Required</sup> <a name="RepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription"></a>

```csharp
public string RepositoryDescription { get; }
```

- *Type:* string

---

##### `UsageText`<sup>Required</sup> <a name="UsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText"></a>

```csharp
public string UsageText { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryRepositoryCatalogData InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---


### EcrPublicPremiumRepositoryTagsList <a name="EcrPublicPremiumRepositoryTagsList" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get"></a>

```csharp
private EcrPublicPremiumRepositoryTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>[]

---


### EcrPublicPremiumRepositoryTagsOutputReference <a name="EcrPublicPremiumRepositoryTagsOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new EcrPublicPremiumRepositoryTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|EcrPublicPremiumRepositoryTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>

---



