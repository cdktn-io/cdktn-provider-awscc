# `amplifygen3DomainAssociation` Submodule <a name="`amplifygen3DomainAssociation` Submodule" id="@cdktn/provider-awscc.amplifygen3DomainAssociation"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3DomainAssociation <a name="Amplifygen3DomainAssociation" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association | awscc_amplifygen3_domain_association}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociation(Construct Scope, string Id, Amplifygen3DomainAssociationConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig">Amplifygen3DomainAssociationConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig">Amplifygen3DomainAssociationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting">PutRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutRouting` <a name="PutRouting" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting"></a>

```csharp
private void PutRouting(Amplifygen3DomainAssociationRouting Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags"></a>

```csharp
private void PutTags(IResolvable|Amplifygen3DomainAssociationTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]

---

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3DomainAssociation resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3DomainAssociation.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3DomainAssociation.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3DomainAssociation.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

Amplifygen3DomainAssociation.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a Amplifygen3DomainAssociation resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3DomainAssociation to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3DomainAssociation that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3DomainAssociation to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainAssociationArn">DomainAssociationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routing">Routing</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference">Amplifygen3DomainAssociationRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList">Amplifygen3DomainAssociationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appNameInput">AppNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementTypeInput">DnsManagementTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainNameInput">DomainNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routingInput">RoutingInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tagsInput">TagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appName">AppName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementType">DnsManagementType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainName">DomainName</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `DomainAssociationArn`<sup>Required</sup> <a name="DomainAssociationArn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainAssociationArn"></a>

```csharp
public string DomainAssociationArn { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Routing`<sup>Required</sup> <a name="Routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routing"></a>

```csharp
public Amplifygen3DomainAssociationRoutingOutputReference Routing { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference">Amplifygen3DomainAssociationRoutingOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tags"></a>

```csharp
public Amplifygen3DomainAssociationTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList">Amplifygen3DomainAssociationTagsList</a>

---

##### `AppNameInput`<sup>Optional</sup> <a name="AppNameInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appNameInput"></a>

```csharp
public string AppNameInput { get; }
```

- *Type:* string

---

##### `DnsManagementTypeInput`<sup>Optional</sup> <a name="DnsManagementTypeInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementTypeInput"></a>

```csharp
public string DnsManagementTypeInput { get; }
```

- *Type:* string

---

##### `DomainNameInput`<sup>Optional</sup> <a name="DomainNameInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainNameInput"></a>

```csharp
public string DomainNameInput { get; }
```

- *Type:* string

---

##### `RoutingInput`<sup>Optional</sup> <a name="RoutingInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routingInput"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRouting RoutingInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tagsInput"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationTags[] TagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appName"></a>

```csharp
public string AppName { get; }
```

- *Type:* string

---

##### `DnsManagementType`<sup>Required</sup> <a name="DnsManagementType" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementType"></a>

```csharp
public string DnsManagementType { get; }
```

- *Type:* string

---

##### `DomainName`<sup>Required</sup> <a name="DomainName" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainName"></a>

```csharp
public string DomainName { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3DomainAssociationConfig <a name="Amplifygen3DomainAssociationConfig" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string AppName,
    string DnsManagementType,
    string DomainName,
    Amplifygen3DomainAssociationRouting Routing,
    IResolvable|Amplifygen3DomainAssociationTags[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.appName">AppName</a></code> | <code>string</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dnsManagementType">DnsManagementType</a></code> | <code>string</code> | Who manages the domain's DNS records. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.domainName">DomainName</a></code> | <code>string</code> | The custom domain name. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.routing">Routing</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | Where requests for the domain go. Specify exactly one of Alias and Redirect. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.tags">Tags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]</code> | Tags to apply to the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.appName"></a>

```csharp
public string AppName { get; set; }
```

- *Type:* string

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#app_name | Amplifygen3DomainAssociation#app_name}

---

##### `DnsManagementType`<sup>Required</sup> <a name="DnsManagementType" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dnsManagementType"></a>

```csharp
public string DnsManagementType { get; set; }
```

- *Type:* string

Who manages the domain's DNS records.

ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#dns_management_type | Amplifygen3DomainAssociation#dns_management_type}

---

##### `DomainName`<sup>Required</sup> <a name="DomainName" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.domainName"></a>

```csharp
public string DomainName { get; set; }
```

- *Type:* string

The custom domain name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#domain_name | Amplifygen3DomainAssociation#domain_name}

---

##### `Routing`<sup>Required</sup> <a name="Routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.routing"></a>

```csharp
public Amplifygen3DomainAssociationRouting Routing { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

Where requests for the domain go. Specify exactly one of Alias and Redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#routing | Amplifygen3DomainAssociation#routing}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.tags"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationTags[] Tags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#tags | Amplifygen3DomainAssociation#tags}

---

### Amplifygen3DomainAssociationRouting <a name="Amplifygen3DomainAssociationRouting" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRouting {
    Amplifygen3DomainAssociationRoutingAlias Alias = null,
    Amplifygen3DomainAssociationRoutingRedirect Redirect = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.alias">Alias</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | Routes the domain to an alias of an environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.redirect">Redirect</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | Redirects requests for the domain to a URL. |

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.alias"></a>

```csharp
public Amplifygen3DomainAssociationRoutingAlias Alias { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

Routes the domain to an alias of an environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias | Amplifygen3DomainAssociation#alias}

---

##### `Redirect`<sup>Optional</sup> <a name="Redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.redirect"></a>

```csharp
public Amplifygen3DomainAssociationRoutingRedirect Redirect { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

Redirects requests for the domain to a URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#redirect | Amplifygen3DomainAssociation#redirect}

---

### Amplifygen3DomainAssociationRoutingAlias <a name="Amplifygen3DomainAssociationRoutingAlias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRoutingAlias {
    string AliasArn = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.property.aliasArn">AliasArn</a></code> | <code>string</code> | The ARN of the alias. |

---

##### `AliasArn`<sup>Optional</sup> <a name="AliasArn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.property.aliasArn"></a>

```csharp
public string AliasArn { get; set; }
```

- *Type:* string

The ARN of the alias.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias_arn | Amplifygen3DomainAssociation#alias_arn}

---

### Amplifygen3DomainAssociationRoutingRedirect <a name="Amplifygen3DomainAssociationRoutingRedirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRoutingRedirect {
    string StatusCode = null,
    string TargetUrl = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.statusCode">StatusCode</a></code> | <code>string</code> | The HTTP status code of the redirect. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.targetUrl">TargetUrl</a></code> | <code>string</code> | The URL to redirect to. |

---

##### `StatusCode`<sup>Optional</sup> <a name="StatusCode" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.statusCode"></a>

```csharp
public string StatusCode { get; set; }
```

- *Type:* string

The HTTP status code of the redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#status_code | Amplifygen3DomainAssociation#status_code}

---

##### `TargetUrl`<sup>Optional</sup> <a name="TargetUrl" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.targetUrl"></a>

```csharp
public string TargetUrl { get; set; }
```

- *Type:* string

The URL to redirect to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#target_url | Amplifygen3DomainAssociation#target_url}

---

### Amplifygen3DomainAssociationTags <a name="Amplifygen3DomainAssociationTags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationTags {
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.key">Key</a></code> | <code>string</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.value">Value</a></code> | <code>string</code> | The tag value. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#key | Amplifygen3DomainAssociation#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#value | Amplifygen3DomainAssociation#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3DomainAssociationRoutingAliasOutputReference <a name="Amplifygen3DomainAssociationRoutingAliasOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRoutingAliasOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resetAliasArn">ResetAliasArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAliasArn` <a name="ResetAliasArn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resetAliasArn"></a>

```csharp
private void ResetAliasArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArnInput">AliasArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArn">AliasArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AliasArnInput`<sup>Optional</sup> <a name="AliasArnInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArnInput"></a>

```csharp
public string AliasArnInput { get; }
```

- *Type:* string

---

##### `AliasArn`<sup>Required</sup> <a name="AliasArn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArn"></a>

```csharp
public string AliasArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRoutingAlias InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

---


### Amplifygen3DomainAssociationRoutingOutputReference <a name="Amplifygen3DomainAssociationRoutingOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRoutingOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias">PutAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect">PutRedirect</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetAlias">ResetAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetRedirect">ResetRedirect</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAlias` <a name="PutAlias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias"></a>

```csharp
private void PutAlias(Amplifygen3DomainAssociationRoutingAlias Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

---

##### `PutRedirect` <a name="PutRedirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect"></a>

```csharp
private void PutRedirect(Amplifygen3DomainAssociationRoutingRedirect Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

---

##### `ResetAlias` <a name="ResetAlias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetAlias"></a>

```csharp
private void ResetAlias()
```

##### `ResetRedirect` <a name="ResetRedirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetRedirect"></a>

```csharp
private void ResetRedirect()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.alias">Alias</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference">Amplifygen3DomainAssociationRoutingAliasOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirect">Redirect</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference">Amplifygen3DomainAssociationRoutingRedirectOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.aliasInput">AliasInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirectInput">RedirectInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Alias`<sup>Required</sup> <a name="Alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.alias"></a>

```csharp
public Amplifygen3DomainAssociationRoutingAliasOutputReference Alias { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference">Amplifygen3DomainAssociationRoutingAliasOutputReference</a>

---

##### `Redirect`<sup>Required</sup> <a name="Redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirect"></a>

```csharp
public Amplifygen3DomainAssociationRoutingRedirectOutputReference Redirect { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference">Amplifygen3DomainAssociationRoutingRedirectOutputReference</a>

---

##### `AliasInput`<sup>Optional</sup> <a name="AliasInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.aliasInput"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRoutingAlias AliasInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

---

##### `RedirectInput`<sup>Optional</sup> <a name="RedirectInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirectInput"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRoutingRedirect RedirectInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRouting InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

---


### Amplifygen3DomainAssociationRoutingRedirectOutputReference <a name="Amplifygen3DomainAssociationRoutingRedirectOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationRoutingRedirectOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetStatusCode">ResetStatusCode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetTargetUrl">ResetTargetUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetStatusCode` <a name="ResetStatusCode" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetStatusCode"></a>

```csharp
private void ResetStatusCode()
```

##### `ResetTargetUrl` <a name="ResetTargetUrl" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetTargetUrl"></a>

```csharp
private void ResetTargetUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCodeInput">StatusCodeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrlInput">TargetUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCode">StatusCode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrl">TargetUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `StatusCodeInput`<sup>Optional</sup> <a name="StatusCodeInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCodeInput"></a>

```csharp
public string StatusCodeInput { get; }
```

- *Type:* string

---

##### `TargetUrlInput`<sup>Optional</sup> <a name="TargetUrlInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrlInput"></a>

```csharp
public string TargetUrlInput { get; }
```

- *Type:* string

---

##### `StatusCode`<sup>Required</sup> <a name="StatusCode" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCode"></a>

```csharp
public string StatusCode { get; }
```

- *Type:* string

---

##### `TargetUrl`<sup>Required</sup> <a name="TargetUrl" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrl"></a>

```csharp
public string TargetUrl { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationRoutingRedirect InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

---


### Amplifygen3DomainAssociationTagsList <a name="Amplifygen3DomainAssociationTagsList" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get"></a>

```csharp
private Amplifygen3DomainAssociationTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>[]

---


### Amplifygen3DomainAssociationTagsOutputReference <a name="Amplifygen3DomainAssociationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new Amplifygen3DomainAssociationTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|Amplifygen3DomainAssociationTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>

---



