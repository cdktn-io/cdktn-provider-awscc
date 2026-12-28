# `securityhubInsight` Submodule <a name="`securityhubInsight` Submodule" id="@cdktn/provider-awscc.securityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityhubInsight <a name="SecurityhubInsight" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight | awscc_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsight(Construct Scope, string Id, SecurityhubInsightConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters">PutFilters</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutFilters` <a name="PutFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters"></a>

```csharp
private void PutFilters(SecurityhubInsightFilters Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SecurityhubInsight.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SecurityhubInsight.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SecurityhubInsight.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

SecurityhubInsight.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityhubInsight to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the SecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn">InsightArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput">FiltersInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput">GroupByAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute">GroupByAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters"></a>

```csharp
public SecurityhubInsightFiltersOutputReference Filters { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `InsightArn`<sup>Required</sup> <a name="InsightArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn"></a>

```csharp
public string InsightArn { get; }
```

- *Type:* string

---

##### `FiltersInput`<sup>Optional</sup> <a name="FiltersInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput"></a>

```csharp
public IResolvable|SecurityhubInsightFilters FiltersInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

##### `GroupByAttributeInput`<sup>Optional</sup> <a name="GroupByAttributeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput"></a>

```csharp
public string GroupByAttributeInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `GroupByAttribute`<sup>Required</sup> <a name="GroupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute"></a>

```csharp
public string GroupByAttribute { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityhubInsightConfig <a name="SecurityhubInsightConfig" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    SecurityhubInsightFilters Filters,
    string GroupByAttribute,
    string Name
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | One or more attributes used to filter the findings included in the insight. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute">GroupByAttribute</a></code> | <code>string</code> | The grouping attribute for the insight's findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name">Name</a></code> | <code>string</code> | The name of a Security Hub insight. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters"></a>

```csharp
public SecurityhubInsightFilters Filters { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

One or more attributes used to filter the findings included in the insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `GroupByAttribute`<sup>Required</sup> <a name="GroupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute"></a>

```csharp
public string GroupByAttribute { get; set; }
```

- *Type:* string

The grouping attribute for the insight's findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of a Security Hub insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}

---

### SecurityhubInsightFilters <a name="SecurityhubInsightFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFilters {
    IResolvable|SecurityhubInsightFiltersAwsAccountId[] AwsAccountId = null,
    IResolvable|SecurityhubInsightFiltersAwsAccountName[] AwsAccountName = null,
    IResolvable|SecurityhubInsightFiltersCompanyName[] CompanyName = null,
    IResolvable|SecurityhubInsightFiltersComplianceAssociatedStandardsId[] ComplianceAssociatedStandardsId = null,
    IResolvable|SecurityhubInsightFiltersComplianceSecurityControlId[] ComplianceSecurityControlId = null,
    IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersName[] ComplianceSecurityControlParametersName = null,
    IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersValue[] ComplianceSecurityControlParametersValue = null,
    IResolvable|SecurityhubInsightFiltersComplianceStatus[] ComplianceStatus = null,
    IResolvable|SecurityhubInsightFiltersConfidence[] Confidence = null,
    IResolvable|SecurityhubInsightFiltersCreatedAt[] CreatedAt = null,
    IResolvable|SecurityhubInsightFiltersCriticality[] Criticality = null,
    IResolvable|SecurityhubInsightFiltersDescription[] Description = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsConfidence[] FindingProviderFieldsConfidence = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsCriticality[] FindingProviderFieldsCriticality = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[] FindingProviderFieldsRelatedFindingsId = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[] FindingProviderFieldsRelatedFindingsProductArn = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[] FindingProviderFieldsSeverityLabel = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[] FindingProviderFieldsSeverityOriginal = null,
    IResolvable|SecurityhubInsightFiltersFindingProviderFieldsTypes[] FindingProviderFieldsTypes = null,
    IResolvable|SecurityhubInsightFiltersFirstObservedAt[] FirstObservedAt = null,
    IResolvable|SecurityhubInsightFiltersGeneratorId[] GeneratorId = null,
    IResolvable|SecurityhubInsightFiltersId[] Id = null,
    IResolvable|SecurityhubInsightFiltersKeyword[] Keyword = null,
    IResolvable|SecurityhubInsightFiltersLastObservedAt[] LastObservedAt = null,
    IResolvable|SecurityhubInsightFiltersMalwareName[] MalwareName = null,
    IResolvable|SecurityhubInsightFiltersMalwarePath[] MalwarePath = null,
    IResolvable|SecurityhubInsightFiltersMalwareState[] MalwareState = null,
    IResolvable|SecurityhubInsightFiltersMalwareType[] MalwareType = null,
    IResolvable|SecurityhubInsightFiltersNetworkDestinationDomain[] NetworkDestinationDomain = null,
    IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV4[] NetworkDestinationIpV4 = null,
    IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV6[] NetworkDestinationIpV6 = null,
    IResolvable|SecurityhubInsightFiltersNetworkDestinationPort[] NetworkDestinationPort = null,
    IResolvable|SecurityhubInsightFiltersNetworkDirection[] NetworkDirection = null,
    IResolvable|SecurityhubInsightFiltersNetworkProtocol[] NetworkProtocol = null,
    IResolvable|SecurityhubInsightFiltersNetworkSourceDomain[] NetworkSourceDomain = null,
    IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4[] NetworkSourceIpV4 = null,
    IResolvable|SecurityhubInsightFiltersNetworkSourceIpV6[] NetworkSourceIpV6 = null,
    IResolvable|SecurityhubInsightFiltersNetworkSourceMac[] NetworkSourceMac = null,
    IResolvable|SecurityhubInsightFiltersNetworkSourcePort[] NetworkSourcePort = null,
    IResolvable|SecurityhubInsightFiltersNoteText[] NoteText = null,
    IResolvable|SecurityhubInsightFiltersNoteUpdatedAt[] NoteUpdatedAt = null,
    IResolvable|SecurityhubInsightFiltersNoteUpdatedBy[] NoteUpdatedBy = null,
    IResolvable|SecurityhubInsightFiltersProcessLaunchedAt[] ProcessLaunchedAt = null,
    IResolvable|SecurityhubInsightFiltersProcessName[] ProcessName = null,
    IResolvable|SecurityhubInsightFiltersProcessParentPid[] ProcessParentPid = null,
    IResolvable|SecurityhubInsightFiltersProcessPath[] ProcessPath = null,
    IResolvable|SecurityhubInsightFiltersProcessPid[] ProcessPid = null,
    IResolvable|SecurityhubInsightFiltersProcessTerminatedAt[] ProcessTerminatedAt = null,
    IResolvable|SecurityhubInsightFiltersProductArn[] ProductArn = null,
    IResolvable|SecurityhubInsightFiltersProductFields[] ProductFields = null,
    IResolvable|SecurityhubInsightFiltersProductName[] ProductName = null,
    IResolvable|SecurityhubInsightFiltersRecommendationText[] RecommendationText = null,
    IResolvable|SecurityhubInsightFiltersRecordState[] RecordState = null,
    IResolvable|SecurityhubInsightFiltersRegion[] Region = null,
    IResolvable|SecurityhubInsightFiltersRelatedFindingsId[] RelatedFindingsId = null,
    IResolvable|SecurityhubInsightFiltersRelatedFindingsProductArn[] RelatedFindingsProductArn = null,
    IResolvable|SecurityhubInsightFiltersResourceApplicationArn[] ResourceApplicationArn = null,
    IResolvable|SecurityhubInsightFiltersResourceApplicationName[] ResourceApplicationName = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[] ResourceAwsEc2InstanceIamInstanceProfileArn = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[] ResourceAwsEc2InstanceImageId = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[] ResourceAwsEc2InstanceIpV4Addresses = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[] ResourceAwsEc2InstanceIpV6Addresses = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[] ResourceAwsEc2InstanceKeyName = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[] ResourceAwsEc2InstanceLaunchedAt = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[] ResourceAwsEc2InstanceSubnetId = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceType[] ResourceAwsEc2InstanceType = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[] ResourceAwsEc2InstanceVpcId = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[] ResourceAwsIamAccessKeyCreatedAt = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[] ResourceAwsIamAccessKeyPrincipalName = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[] ResourceAwsIamAccessKeyStatus = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[] ResourceAwsIamAccessKeyUserName = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsIamUserUserName[] ResourceAwsIamUserUserName = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[] ResourceAwsS3BucketOwnerId = null,
    IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[] ResourceAwsS3BucketOwnerName = null,
    IResolvable|SecurityhubInsightFiltersResourceContainerImageId[] ResourceContainerImageId = null,
    IResolvable|SecurityhubInsightFiltersResourceContainerImageName[] ResourceContainerImageName = null,
    IResolvable|SecurityhubInsightFiltersResourceContainerLaunchedAt[] ResourceContainerLaunchedAt = null,
    IResolvable|SecurityhubInsightFiltersResourceContainerName[] ResourceContainerName = null,
    IResolvable|SecurityhubInsightFiltersResourceDetailsOther[] ResourceDetailsOther = null,
    IResolvable|SecurityhubInsightFiltersResourceId[] ResourceId = null,
    IResolvable|SecurityhubInsightFiltersResourcePartition[] ResourcePartition = null,
    IResolvable|SecurityhubInsightFiltersResourceRegion[] ResourceRegion = null,
    IResolvable|SecurityhubInsightFiltersResourceTags[] ResourceTags = null,
    IResolvable|SecurityhubInsightFiltersResourceType[] ResourceType = null,
    IResolvable|SecurityhubInsightFiltersSample[] Sample = null,
    IResolvable|SecurityhubInsightFiltersSeverityLabel[] SeverityLabel = null,
    IResolvable|SecurityhubInsightFiltersSeverityNormalized[] SeverityNormalized = null,
    IResolvable|SecurityhubInsightFiltersSeverityProduct[] SeverityProduct = null,
    IResolvable|SecurityhubInsightFiltersSourceUrl[] SourceUrl = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorCategory[] ThreatIntelIndicatorCategory = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[] ThreatIntelIndicatorLastObservedAt = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSource[] ThreatIntelIndicatorSource = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[] ThreatIntelIndicatorSourceUrl = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorType[] ThreatIntelIndicatorType = null,
    IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorValue[] ThreatIntelIndicatorValue = null,
    IResolvable|SecurityhubInsightFiltersTitle[] Title = null,
    IResolvable|SecurityhubInsightFiltersType[] Type = null,
    IResolvable|SecurityhubInsightFiltersUpdatedAt[] UpdatedAt = null,
    IResolvable|SecurityhubInsightFiltersUserDefinedFields[] UserDefinedFields = null,
    IResolvable|SecurityhubInsightFiltersVerificationState[] VerificationState = null,
    IResolvable|SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[] VulnerabilitiesExploitAvailable = null,
    IResolvable|SecurityhubInsightFiltersVulnerabilitiesFixAvailable[] VulnerabilitiesFixAvailable = null,
    IResolvable|SecurityhubInsightFiltersWorkflowState[] WorkflowState = null,
    IResolvable|SecurityhubInsightFiltersWorkflowStatus[] WorkflowStatus = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId">AwsAccountId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]</code> | The AWS account ID in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName">AwsAccountName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]</code> | The name of the AWS account in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName">CompanyName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]</code> | The name of the findings provider (company) that owns the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId">ComplianceAssociatedStandardsId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]</code> | The unique identifier of a standard in which a control is enabled. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId">ComplianceSecurityControlId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]</code> | The unique identifier of a control across standards. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName">ComplianceSecurityControlParametersName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]</code> | The name of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue">ComplianceSecurityControlParametersValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]</code> | The current value of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus">ComplianceStatus</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]</code> | Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence">Confidence</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | A finding's confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt">CreatedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality">Criticality</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]</code> | The level of importance assigned to the resources associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description">Description</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]</code> | A finding's description. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence">FindingProviderFieldsConfidence</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]</code> | The finding provider value for the finding confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality">FindingProviderFieldsCriticality</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]</code> | The finding provider value for the level of importance assigned to the resources associated with the findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId">FindingProviderFieldsRelatedFindingsId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]</code> | The finding identifier of a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn">FindingProviderFieldsRelatedFindingsProductArn</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]</code> | The ARN of the solution that generated a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel">FindingProviderFieldsSeverityLabel</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]</code> | The finding provider value for the severity label. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal">FindingProviderFieldsSeverityOriginal</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]</code> | The finding provider's original value for the severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes">FindingProviderFieldsTypes</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]</code> | One or more finding types that the finding provider assigned to the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt">FirstObservedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId">GeneratorId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]</code> | The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id">Id</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | The security findings provider-specific identifier for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword">Keyword</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | A keyword for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt">LastObservedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName">MalwareName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]</code> | The name of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath">MalwarePath</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]</code> | The filesystem path of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState">MalwareState</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]</code> | The state of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType">MalwareType</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]</code> | The type of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain">NetworkDestinationDomain</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]</code> | The destination domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4">NetworkDestinationIpV4</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]</code> | The destination IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6">NetworkDestinationIpV6</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]</code> | The destination IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort">NetworkDestinationPort</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]</code> | The destination port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection">NetworkDirection</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]</code> | Indicates the direction of network traffic associated with a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol">NetworkProtocol</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]</code> | The protocol of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain">NetworkSourceDomain</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]</code> | The source domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4">NetworkSourceIpV4</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | The source IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6">NetworkSourceIpV6</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]</code> | The source IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac">NetworkSourceMac</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]</code> | The source media access control (MAC) address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort">NetworkSourcePort</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]</code> | The source port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText">NoteText</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]</code> | The text of a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt">NoteUpdatedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]</code> | The timestamp of when the note was updated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy">NoteUpdatedBy</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]</code> | The principal that created a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt">ProcessLaunchedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]</code> | A timestamp that identifies when the process was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName">ProcessName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]</code> | The name of the process. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid">ProcessParentPid</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]</code> | The parent process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath">ProcessPath</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]</code> | The path to the process executable. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid">ProcessPid</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]</code> | The process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt">ProcessTerminatedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]</code> | A timestamp that identifies when the process was terminated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn">ProductArn</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]</code> | The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields">ProductFields</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]</code> | A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName">ProductName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]</code> | The name of the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText">RecommendationText</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]</code> | The recommendation of what to do about the issue described in a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState">RecordState</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]</code> | The updated record state for the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region">Region</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]</code> | The Region from which the finding was generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId">RelatedFindingsId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]</code> | The solution-generated identifier for a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn">RelatedFindingsProductArn</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]</code> | The ARN of the solution that generated a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn">ResourceApplicationArn</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]</code> | The ARN of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName">ResourceApplicationName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]</code> | The name of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn">ResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]</code> | The IAM profile ARN of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId">ResourceAwsEc2InstanceImageId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]</code> | The Amazon Machine Image (AMI) ID of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses">ResourceAwsEc2InstanceIpV4Addresses</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]</code> | The IPv4 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses">ResourceAwsEc2InstanceIpV6Addresses</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]</code> | The IPv6 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName">ResourceAwsEc2InstanceKeyName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]</code> | The key name associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt">ResourceAwsEc2InstanceLaunchedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]</code> | The date and time the instance was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId">ResourceAwsEc2InstanceSubnetId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]</code> | The identifier of the subnet that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType">ResourceAwsEc2InstanceType</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]</code> | The instance type of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId">ResourceAwsEc2InstanceVpcId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]</code> | The identifier of the VPC that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt">ResourceAwsIamAccessKeyCreatedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]</code> | The creation date/time of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName">ResourceAwsIamAccessKeyPrincipalName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]</code> | The name of the principal that is associated with an IAM access key. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus">ResourceAwsIamAccessKeyStatus</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]</code> | The status of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName">ResourceAwsIamAccessKeyUserName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]</code> | The user associated with the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName">ResourceAwsIamUserUserName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]</code> | The name of an IAM user. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId">ResourceAwsS3BucketOwnerId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]</code> | The canonical user ID of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName">ResourceAwsS3BucketOwnerName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]</code> | The display name of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId">ResourceContainerImageId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]</code> | The identifier of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName">ResourceContainerImageName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]</code> | The name of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt">ResourceContainerLaunchedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]</code> | A timestamp that identifies when the container was started. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName">ResourceContainerName</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]</code> | The name of the container related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther">ResourceDetailsOther</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]</code> | The details of a resource that doesn't have a specific subfield for the resource type defined. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId">ResourceId</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]</code> | The canonical identifier for the given resource type. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition">ResourcePartition</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]</code> | The canonical AWS partition name that the Region is assigned to. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion">ResourceRegion</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]</code> | The canonical AWS external Region name where this resource is located. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags">ResourceTags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | A list of AWS tags associated with a resource at the time the finding was processed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType">ResourceType</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]</code> | Specifies the type of the resource that details are provided for. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample">Sample</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | Indicates whether or not sample findings are included in the filter results. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel">SeverityLabel</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]</code> | The label of a finding's severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized">SeverityNormalized</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]</code> | The normalized severity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct">SeverityProduct</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]</code> | The native severity as defined by the security findings provider's solution that generated the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl">SourceUrl</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]</code> | A URL that links to a page about the current finding in the security findings provider's solution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory">ThreatIntelIndicatorCategory</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]</code> | The category of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt">ThreatIntelIndicatorLastObservedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]</code> | A timestamp that identifies the last observation of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource">ThreatIntelIndicatorSource</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]</code> | The source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl">ThreatIntelIndicatorSourceUrl</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]</code> | The URL for more details from the source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType">ThreatIntelIndicatorType</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]</code> | The type of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue">ThreatIntelIndicatorValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]</code> | The value of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title">Title</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]</code> | A finding's title. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type">Type</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]</code> | A finding type in the format of namespace/category/classifier that classifies a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt">UpdatedAt</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields">UserDefinedFields</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]</code> | A list of name/value string pairs associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState">VerificationState</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]</code> | The veracity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable">VulnerabilitiesExploitAvailable</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]</code> | Indicates whether a software vulnerability in your environment has a known exploit. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable">VulnerabilitiesFixAvailable</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]</code> | Indicates whether a vulnerability is fixed in a newer version of the affected software packages. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState">WorkflowState</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]</code> | The workflow state of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus">WorkflowStatus</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]</code> | The status of the investigation into a finding. |

---

##### `AwsAccountId`<sup>Optional</sup> <a name="AwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersAwsAccountId[] AwsAccountId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

The AWS account ID in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

##### `AwsAccountName`<sup>Optional</sup> <a name="AwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersAwsAccountName[] AwsAccountName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

The name of the AWS account in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

##### `CompanyName`<sup>Optional</sup> <a name="CompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCompanyName[] CompanyName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

The name of the findings provider (company) that owns the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

##### `ComplianceAssociatedStandardsId`<sup>Optional</sup> <a name="ComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceAssociatedStandardsId[] ComplianceAssociatedStandardsId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

The unique identifier of a standard in which a control is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

##### `ComplianceSecurityControlId`<sup>Optional</sup> <a name="ComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlId[] ComplianceSecurityControlId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

The unique identifier of a control across standards.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

##### `ComplianceSecurityControlParametersName`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersName[] ComplianceSecurityControlParametersName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

The name of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

##### `ComplianceSecurityControlParametersValue`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersValue[] ComplianceSecurityControlParametersValue { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

The current value of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

##### `ComplianceStatus`<sup>Optional</sup> <a name="ComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceStatus[] ComplianceStatus { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

##### `Confidence`<sup>Optional</sup> <a name="Confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersConfidence[] Confidence { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

A finding's confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

##### `CreatedAt`<sup>Optional</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAt[] CreatedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

##### `Criticality`<sup>Optional</sup> <a name="Criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCriticality[] Criticality { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

The level of importance assigned to the resources associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersDescription[] Description { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

A finding's description.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

##### `FindingProviderFieldsConfidence`<sup>Optional</sup> <a name="FindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsConfidence[] FindingProviderFieldsConfidence { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

The finding provider value for the finding confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

##### `FindingProviderFieldsCriticality`<sup>Optional</sup> <a name="FindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsCriticality[] FindingProviderFieldsCriticality { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

The finding provider value for the level of importance assigned to the resources associated with the findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

##### `FindingProviderFieldsRelatedFindingsId`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[] FindingProviderFieldsRelatedFindingsId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

The finding identifier of a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

##### `FindingProviderFieldsRelatedFindingsProductArn`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[] FindingProviderFieldsRelatedFindingsProductArn { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

The ARN of the solution that generated a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

##### `FindingProviderFieldsSeverityLabel`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[] FindingProviderFieldsSeverityLabel { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

The finding provider value for the severity label.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

##### `FindingProviderFieldsSeverityOriginal`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[] FindingProviderFieldsSeverityOriginal { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

The finding provider's original value for the severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

##### `FindingProviderFieldsTypes`<sup>Optional</sup> <a name="FindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsTypes[] FindingProviderFieldsTypes { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

One or more finding types that the finding provider assigned to the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

##### `FirstObservedAt`<sup>Optional</sup> <a name="FirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFirstObservedAt[] FirstObservedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

##### `GeneratorId`<sup>Optional</sup> <a name="GeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersGeneratorId[] GeneratorId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

The identifier for the solution-specific component (a discrete unit of logic) that generated a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersId[] Id { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

The security findings provider-specific identifier for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Keyword`<sup>Optional</sup> <a name="Keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersKeyword[] Keyword { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

A keyword for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

##### `LastObservedAt`<sup>Optional</sup> <a name="LastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersLastObservedAt[] LastObservedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

##### `MalwareName`<sup>Optional</sup> <a name="MalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareName[] MalwareName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

The name of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

##### `MalwarePath`<sup>Optional</sup> <a name="MalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwarePath[] MalwarePath { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

The filesystem path of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

##### `MalwareState`<sup>Optional</sup> <a name="MalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareState[] MalwareState { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

The state of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

##### `MalwareType`<sup>Optional</sup> <a name="MalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareType[] MalwareType { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

The type of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

##### `NetworkDestinationDomain`<sup>Optional</sup> <a name="NetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationDomain[] NetworkDestinationDomain { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

The destination domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

##### `NetworkDestinationIpV4`<sup>Optional</sup> <a name="NetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV4[] NetworkDestinationIpV4 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

The destination IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v4 | SecurityhubInsight#network_destination_ip_v4}

---

##### `NetworkDestinationIpV6`<sup>Optional</sup> <a name="NetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV6[] NetworkDestinationIpV6 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

The destination IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v6 | SecurityhubInsight#network_destination_ip_v6}

---

##### `NetworkDestinationPort`<sup>Optional</sup> <a name="NetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationPort[] NetworkDestinationPort { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

The destination port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

##### `NetworkDirection`<sup>Optional</sup> <a name="NetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDirection[] NetworkDirection { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

Indicates the direction of network traffic associated with a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

##### `NetworkProtocol`<sup>Optional</sup> <a name="NetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkProtocol[] NetworkProtocol { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

The protocol of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

##### `NetworkSourceDomain`<sup>Optional</sup> <a name="NetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceDomain[] NetworkSourceDomain { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

The source domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

##### `NetworkSourceIpV4`<sup>Optional</sup> <a name="NetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4[] NetworkSourceIpV4 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

The source IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v4 | SecurityhubInsight#network_source_ip_v4}

---

##### `NetworkSourceIpV6`<sup>Optional</sup> <a name="NetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV6[] NetworkSourceIpV6 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

The source IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v6 | SecurityhubInsight#network_source_ip_v6}

---

##### `NetworkSourceMac`<sup>Optional</sup> <a name="NetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceMac[] NetworkSourceMac { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

The source media access control (MAC) address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

##### `NetworkSourcePort`<sup>Optional</sup> <a name="NetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourcePort[] NetworkSourcePort { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

The source port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

##### `NoteText`<sup>Optional</sup> <a name="NoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteText[] NoteText { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

The text of a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

##### `NoteUpdatedAt`<sup>Optional</sup> <a name="NoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteUpdatedAt[] NoteUpdatedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

The timestamp of when the note was updated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

##### `NoteUpdatedBy`<sup>Optional</sup> <a name="NoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteUpdatedBy[] NoteUpdatedBy { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

The principal that created a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

##### `ProcessLaunchedAt`<sup>Optional</sup> <a name="ProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessLaunchedAt[] ProcessLaunchedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

A timestamp that identifies when the process was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

##### `ProcessName`<sup>Optional</sup> <a name="ProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessName[] ProcessName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

The name of the process.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

##### `ProcessParentPid`<sup>Optional</sup> <a name="ProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessParentPid[] ProcessParentPid { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

The parent process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

##### `ProcessPath`<sup>Optional</sup> <a name="ProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessPath[] ProcessPath { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

The path to the process executable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

##### `ProcessPid`<sup>Optional</sup> <a name="ProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessPid[] ProcessPid { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

The process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

##### `ProcessTerminatedAt`<sup>Optional</sup> <a name="ProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessTerminatedAt[] ProcessTerminatedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

A timestamp that identifies when the process was terminated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

##### `ProductArn`<sup>Optional</sup> <a name="ProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductArn[] ProductArn { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

##### `ProductFields`<sup>Optional</sup> <a name="ProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductFields[] ProductFields { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

##### `ProductName`<sup>Optional</sup> <a name="ProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductName[] ProductName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

The name of the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

##### `RecommendationText`<sup>Optional</sup> <a name="RecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRecommendationText[] RecommendationText { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

The recommendation of what to do about the issue described in a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

##### `RecordState`<sup>Optional</sup> <a name="RecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRecordState[] RecordState { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

The updated record state for the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRegion[] Region { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

The Region from which the finding was generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

##### `RelatedFindingsId`<sup>Optional</sup> <a name="RelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRelatedFindingsId[] RelatedFindingsId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

The solution-generated identifier for a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

##### `RelatedFindingsProductArn`<sup>Optional</sup> <a name="RelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRelatedFindingsProductArn[] RelatedFindingsProductArn { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

The ARN of the solution that generated a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

##### `ResourceApplicationArn`<sup>Optional</sup> <a name="ResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceApplicationArn[] ResourceApplicationArn { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

The ARN of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_arn | SecurityhubInsight#resource_application_arn}

---

##### `ResourceApplicationName`<sup>Optional</sup> <a name="ResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceApplicationName[] ResourceApplicationName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

The name of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_name | SecurityhubInsight#resource_application_name}

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArn`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[] ResourceAwsEc2InstanceIamInstanceProfileArn { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

The IAM profile ARN of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec_2_instance_iam_instance_profile_arn}

---

##### `ResourceAwsEc2InstanceImageId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[] ResourceAwsEc2InstanceImageId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

The Amazon Machine Image (AMI) ID of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_image_id | SecurityhubInsight#resource_aws_ec_2_instance_image_id}

---

##### `ResourceAwsEc2InstanceIpV4Addresses`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[] ResourceAwsEc2InstanceIpV4Addresses { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

The IPv4 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v4_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v4_addresses}

---

##### `ResourceAwsEc2InstanceIpV6Addresses`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[] ResourceAwsEc2InstanceIpV6Addresses { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

The IPv6 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v6_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v6_addresses}

---

##### `ResourceAwsEc2InstanceKeyName`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[] ResourceAwsEc2InstanceKeyName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

The key name associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_key_name | SecurityhubInsight#resource_aws_ec_2_instance_key_name}

---

##### `ResourceAwsEc2InstanceLaunchedAt`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[] ResourceAwsEc2InstanceLaunchedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

The date and time the instance was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_launched_at | SecurityhubInsight#resource_aws_ec_2_instance_launched_at}

---

##### `ResourceAwsEc2InstanceSubnetId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[] ResourceAwsEc2InstanceSubnetId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

The identifier of the subnet that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_subnet_id | SecurityhubInsight#resource_aws_ec_2_instance_subnet_id}

---

##### `ResourceAwsEc2InstanceType`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceType[] ResourceAwsEc2InstanceType { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

The instance type of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_type | SecurityhubInsight#resource_aws_ec_2_instance_type}

---

##### `ResourceAwsEc2InstanceVpcId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[] ResourceAwsEc2InstanceVpcId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

The identifier of the VPC that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_vpc_id | SecurityhubInsight#resource_aws_ec_2_instance_vpc_id}

---

##### `ResourceAwsIamAccessKeyCreatedAt`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[] ResourceAwsIamAccessKeyCreatedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

The creation date/time of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

##### `ResourceAwsIamAccessKeyPrincipalName`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[] ResourceAwsIamAccessKeyPrincipalName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

The name of the principal that is associated with an IAM access key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_principal_name | SecurityhubInsight#resource_aws_iam_access_key_principal_name}

---

##### `ResourceAwsIamAccessKeyStatus`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[] ResourceAwsIamAccessKeyStatus { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

The status of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

##### `ResourceAwsIamAccessKeyUserName`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[] ResourceAwsIamAccessKeyUserName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

The user associated with the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

##### `ResourceAwsIamUserUserName`<sup>Optional</sup> <a name="ResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamUserUserName[] ResourceAwsIamUserUserName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

The name of an IAM user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_user_user_name | SecurityhubInsight#resource_aws_iam_user_user_name}

---

##### `ResourceAwsS3BucketOwnerId`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[] ResourceAwsS3BucketOwnerId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

The canonical user ID of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

##### `ResourceAwsS3BucketOwnerName`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[] ResourceAwsS3BucketOwnerName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

The display name of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

##### `ResourceContainerImageId`<sup>Optional</sup> <a name="ResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerImageId[] ResourceContainerImageId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

The identifier of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

##### `ResourceContainerImageName`<sup>Optional</sup> <a name="ResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerImageName[] ResourceContainerImageName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

The name of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

##### `ResourceContainerLaunchedAt`<sup>Optional</sup> <a name="ResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerLaunchedAt[] ResourceContainerLaunchedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

A timestamp that identifies when the container was started.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

##### `ResourceContainerName`<sup>Optional</sup> <a name="ResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerName[] ResourceContainerName { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

The name of the container related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

##### `ResourceDetailsOther`<sup>Optional</sup> <a name="ResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceDetailsOther[] ResourceDetailsOther { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

The details of a resource that doesn't have a specific subfield for the resource type defined.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

##### `ResourceId`<sup>Optional</sup> <a name="ResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceId[] ResourceId { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

The canonical identifier for the given resource type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

##### `ResourcePartition`<sup>Optional</sup> <a name="ResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourcePartition[] ResourcePartition { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

The canonical AWS partition name that the Region is assigned to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

##### `ResourceRegion`<sup>Optional</sup> <a name="ResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceRegion[] ResourceRegion { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

The canonical AWS external Region name where this resource is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

##### `ResourceTags`<sup>Optional</sup> <a name="ResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceTags[] ResourceTags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

A list of AWS tags associated with a resource at the time the finding was processed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

##### `ResourceType`<sup>Optional</sup> <a name="ResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceType[] ResourceType { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

Specifies the type of the resource that details are provided for.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

##### `Sample`<sup>Optional</sup> <a name="Sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSample[] Sample { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

Indicates whether or not sample findings are included in the filter results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#sample | SecurityhubInsight#sample}

---

##### `SeverityLabel`<sup>Optional</sup> <a name="SeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityLabel[] SeverityLabel { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

The label of a finding's severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

##### `SeverityNormalized`<sup>Optional</sup> <a name="SeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityNormalized[] SeverityNormalized { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

The normalized severity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_normalized | SecurityhubInsight#severity_normalized}

---

##### `SeverityProduct`<sup>Optional</sup> <a name="SeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityProduct[] SeverityProduct { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

The native severity as defined by the security findings provider's solution that generated the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_product | SecurityhubInsight#severity_product}

---

##### `SourceUrl`<sup>Optional</sup> <a name="SourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSourceUrl[] SourceUrl { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

A URL that links to a page about the current finding in the security findings provider's solution.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

##### `ThreatIntelIndicatorCategory`<sup>Optional</sup> <a name="ThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorCategory[] ThreatIntelIndicatorCategory { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

The category of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

##### `ThreatIntelIndicatorLastObservedAt`<sup>Optional</sup> <a name="ThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[] ThreatIntelIndicatorLastObservedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

A timestamp that identifies the last observation of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

##### `ThreatIntelIndicatorSource`<sup>Optional</sup> <a name="ThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSource[] ThreatIntelIndicatorSource { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

The source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

##### `ThreatIntelIndicatorSourceUrl`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[] ThreatIntelIndicatorSourceUrl { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

The URL for more details from the source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

##### `ThreatIntelIndicatorType`<sup>Optional</sup> <a name="ThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorType[] ThreatIntelIndicatorType { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

The type of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

##### `ThreatIntelIndicatorValue`<sup>Optional</sup> <a name="ThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorValue[] ThreatIntelIndicatorValue { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

The value of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

##### `Title`<sup>Optional</sup> <a name="Title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersTitle[] Title { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

A finding's title.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersType[] Type { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

A finding type in the format of namespace/category/classifier that classifies a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

##### `UpdatedAt`<sup>Optional</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersUpdatedAt[] UpdatedAt { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

##### `UserDefinedFields`<sup>Optional</sup> <a name="UserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersUserDefinedFields[] UserDefinedFields { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

A list of name/value string pairs associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#user_defined_fields | SecurityhubInsight#user_defined_fields}

---

##### `VerificationState`<sup>Optional</sup> <a name="VerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVerificationState[] VerificationState { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

The veracity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

##### `VulnerabilitiesExploitAvailable`<sup>Optional</sup> <a name="VulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[] VulnerabilitiesExploitAvailable { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

Indicates whether a software vulnerability in your environment has a known exploit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_exploit_available | SecurityhubInsight#vulnerabilities_exploit_available}

---

##### `VulnerabilitiesFixAvailable`<sup>Optional</sup> <a name="VulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVulnerabilitiesFixAvailable[] VulnerabilitiesFixAvailable { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

Indicates whether a vulnerability is fixed in a newer version of the affected software packages.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_fix_available | SecurityhubInsight#vulnerabilities_fix_available}

---

##### `WorkflowState`<sup>Optional</sup> <a name="WorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersWorkflowState[] WorkflowState { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

The workflow state of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_state | SecurityhubInsight#workflow_state}

---

##### `WorkflowStatus`<sup>Optional</sup> <a name="WorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersWorkflowStatus[] WorkflowStatus { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

The status of the investigation into a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

### SecurityhubInsightFiltersAwsAccountId <a name="SecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersAwsAccountId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersAwsAccountName <a name="SecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersAwsAccountName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCompanyName <a name="SecurityhubInsightFiltersCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCompanyName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="SecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersComplianceAssociatedStandardsId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlId <a name="SecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersComplianceSecurityControlId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersComplianceSecurityControlParametersName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersComplianceSecurityControlParametersValue {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceStatus <a name="SecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersComplianceStatus {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersConfidence <a name="SecurityhubInsightFiltersConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersConfidence {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersCreatedAt <a name="SecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCreatedAt {
    SecurityhubInsightFiltersCreatedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersCreatedAtDateRange <a name="SecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCreatedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCriticality <a name="SecurityhubInsightFiltersCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCriticality {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersDescription <a name="SecurityhubInsightFiltersDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersDescription {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="SecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsConfidence {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="SecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsCriticality {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsTypes <a name="SecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFindingProviderFieldsTypes {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFirstObservedAt <a name="SecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFirstObservedAt {
    SecurityhubInsightFiltersFirstObservedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersFirstObservedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersFirstObservedAtDateRange <a name="SecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersFirstObservedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersGeneratorId <a name="SecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersGeneratorId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersId <a name="SecurityhubInsightFiltersId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersKeyword <a name="SecurityhubInsightFiltersKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersKeyword {
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value">Value</a></code> | <code>string</code> | A value for the keyword. |

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

A value for the keyword.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersLastObservedAt <a name="SecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersLastObservedAt {
    SecurityhubInsightFiltersLastObservedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersLastObservedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersLastObservedAtDateRange <a name="SecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersLastObservedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareName <a name="SecurityhubInsightFiltersMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersMalwareName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwarePath <a name="SecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersMalwarePath {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareState <a name="SecurityhubInsightFiltersMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersMalwareState {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareType <a name="SecurityhubInsightFiltersMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersMalwareType {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationDomain <a name="SecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkDestinationDomain {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationIpV4 <a name="SecurityhubInsightFiltersNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkDestinationIpV4 {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationIpV6 <a name="SecurityhubInsightFiltersNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkDestinationIpV6 {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationPort <a name="SecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkDestinationPort {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNetworkDirection <a name="SecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkDirection {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkProtocol <a name="SecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkProtocol {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceDomain <a name="SecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceDomain {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceIpV4 <a name="SecurityhubInsightFiltersNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceIpV4 {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceIpV6 <a name="SecurityhubInsightFiltersNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceIpV6 {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceMac <a name="SecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceMac {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourcePort <a name="SecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourcePort {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNoteText <a name="SecurityhubInsightFiltersNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNoteText {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedAt <a name="SecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNoteUpdatedAt {
    SecurityhubInsightFiltersNoteUpdatedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersNoteUpdatedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="SecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNoteUpdatedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedBy <a name="SecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNoteUpdatedBy {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessLaunchedAt <a name="SecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessLaunchedAt {
    SecurityhubInsightFiltersProcessLaunchedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersProcessLaunchedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="SecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessLaunchedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessName <a name="SecurityhubInsightFiltersProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessParentPid <a name="SecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessParentPid {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessPath <a name="SecurityhubInsightFiltersProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessPath {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessPid <a name="SecurityhubInsightFiltersProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessPid {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessTerminatedAt <a name="SecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessTerminatedAt {
    SecurityhubInsightFiltersProcessTerminatedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersProcessTerminatedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="SecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProcessTerminatedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductArn <a name="SecurityhubInsightFiltersProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProductArn {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductFields <a name="SecurityhubInsightFiltersProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProductFields {
    string Comparison = null,
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key">Key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductName <a name="SecurityhubInsightFiltersProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersProductName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecommendationText <a name="SecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersRecommendationText {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecordState <a name="SecurityhubInsightFiltersRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersRecordState {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRegion <a name="SecurityhubInsightFiltersRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersRegion {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsId <a name="SecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersRelatedFindingsId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsProductArn <a name="SecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersRelatedFindingsProductArn {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationArn <a name="SecurityhubInsightFiltersResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceApplicationArn {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationName <a name="SecurityhubInsightFiltersResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceApplicationName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceImageId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses {
    string Cidr = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr">Cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr"></a>

```csharp
public string Cidr { get; set; }
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt {
    SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceType {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt {
    SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamUserUserName <a name="SecurityhubInsightFiltersResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsIamUserUserName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsS3BucketOwnerId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceAwsS3BucketOwnerName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageId <a name="SecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceContainerImageId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageName <a name="SecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceContainerImageName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAt <a name="SecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceContainerLaunchedAt {
    SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerName <a name="SecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceContainerName {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceDetailsOther <a name="SecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceDetailsOther {
    string Comparison = null,
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key">Key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceId <a name="SecurityhubInsightFiltersResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceId {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourcePartition <a name="SecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourcePartition {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceRegion <a name="SecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceRegion {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceTags <a name="SecurityhubInsightFiltersResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceTags {
    string Comparison = null,
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key">Key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceType <a name="SecurityhubInsightFiltersResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceType {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSample <a name="SecurityhubInsightFiltersSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSample {
    bool|IResolvable Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value">Value</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | The value of the boolean. |

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value"></a>

```csharp
public bool|IResolvable Value { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

The value of the boolean.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityLabel <a name="SecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSeverityLabel {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityNormalized <a name="SecurityhubInsightFiltersSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSeverityNormalized {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSeverityProduct <a name="SecurityhubInsightFiltersSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSeverityProduct {
    double Eq = null,
    double Gte = null,
    double Lte = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq">Eq</a></code> | <code>double</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte">Gte</a></code> | <code>double</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte">Lte</a></code> | <code>double</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq"></a>

```csharp
public double Eq { get; set; }
```

- *Type:* double

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte"></a>

```csharp
public double Gte { get; set; }
```

- *Type:* double

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte"></a>

```csharp
public double Lte { get; set; }
```

- *Type:* double

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSourceUrl <a name="SecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSourceUrl {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="SecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorCategory {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt {
    SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSource <a name="SecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorSource {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorType <a name="SecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorType {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorValue <a name="SecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersThreatIntelIndicatorValue {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersTitle <a name="SecurityhubInsightFiltersTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersTitle {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersType <a name="SecurityhubInsightFiltersType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersType {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUpdatedAt <a name="SecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersUpdatedAt {
    SecurityhubInsightFiltersUpdatedAtDateRange DateRange = null,
    string End = null,
    string Start = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end">End</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start">Start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersUpdatedAtDateRange DateRange { get; set; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end"></a>

```csharp
public string End { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start"></a>

```csharp
public string Start { get; set; }
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersUpdatedAtDateRange <a name="SecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersUpdatedAtDateRange {
    string Unit = null,
    double Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit">Unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value">Value</a></code> | <code>double</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUserDefinedFields <a name="SecurityhubInsightFiltersUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersUserDefinedFields {
    string Comparison = null,
    string Key = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key">Key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVerificationState <a name="SecurityhubInsightFiltersVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersVerificationState {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesExploitAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersVulnerabilitiesExploitAvailable {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesFixAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersVulnerabilitiesFixAvailable {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowState <a name="SecurityhubInsightFiltersWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersWorkflowState {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowStatus <a name="SecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersWorkflowStatus {
    string Comparison = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison">Comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value">Value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison"></a>

```csharp
public string Comparison { get; set; }
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityhubInsightFiltersConfidenceList <a name="SecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersConfidenceList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get"></a>

```csharp
private SecurityhubInsightFiltersConfidenceOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersConfidence[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---


### SecurityhubInsightFiltersConfidenceOutputReference <a name="SecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersConfidenceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq">ResetEq</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte">ResetGte</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte">ResetLte</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEq` <a name="ResetEq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq"></a>

```csharp
private void ResetEq()
```

##### `ResetGte` <a name="ResetGte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte"></a>

```csharp
private void ResetGte()
```

##### `ResetLte` <a name="ResetLte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte"></a>

```csharp
private void ResetLte()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput">EqInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput">GteInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput">LteInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq">Eq</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte">Gte</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte">Lte</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `EqInput`<sup>Optional</sup> <a name="EqInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput"></a>

```csharp
public double EqInput { get; }
```

- *Type:* double

---

##### `GteInput`<sup>Optional</sup> <a name="GteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput"></a>

```csharp
public double GteInput { get; }
```

- *Type:* double

---

##### `LteInput`<sup>Optional</sup> <a name="LteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput"></a>

```csharp
public double LteInput { get; }
```

- *Type:* double

---

##### `Eq`<sup>Required</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```csharp
public double Eq { get; }
```

- *Type:* double

---

##### `Gte`<sup>Required</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```csharp
public double Gte { get; }
```

- *Type:* double

---

##### `Lte`<sup>Required</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```csharp
public double Lte { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersConfidence InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>

---


### SecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="SecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCreatedAtDateRangeOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit">ResetUnit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetUnit` <a name="ResetUnit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit"></a>

```csharp
private void ResetUnit()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput">UnitInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput">ValueInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">Unit</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">Value</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `UnitInput`<sup>Optional</sup> <a name="UnitInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput"></a>

```csharp
public string UnitInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput"></a>

```csharp
public double ValueInput { get; }
```

- *Type:* double

---

##### `Unit`<sup>Required</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```csharp
public string Unit { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```csharp
public double Value { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAtDateRange InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---


### SecurityhubInsightFiltersCreatedAtList <a name="SecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCreatedAtList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get"></a>

```csharp
private SecurityhubInsightFiltersCreatedAtOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAt[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---


### SecurityhubInsightFiltersCreatedAtOutputReference <a name="SecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersCreatedAtOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange">PutDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange">ResetDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd">ResetEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart">ResetStart</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDateRange` <a name="PutDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange"></a>

```csharp
private void PutDateRange(SecurityhubInsightFiltersCreatedAtDateRange Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `ResetDateRange` <a name="ResetDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange"></a>

```csharp
private void ResetDateRange()
```

##### `ResetEnd` <a name="ResetEnd" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd"></a>

```csharp
private void ResetEnd()
```

##### `ResetStart` <a name="ResetStart" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart"></a>

```csharp
private void ResetStart()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput">DateRangeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput">EndInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput">StartInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end">End</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start">Start</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DateRange`<sup>Required</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtDateRangeOutputReference DateRange { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `DateRangeInput`<sup>Optional</sup> <a name="DateRangeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAtDateRange DateRangeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `EndInput`<sup>Optional</sup> <a name="EndInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput"></a>

```csharp
public string EndInput { get; }
```

- *Type:* string

---

##### `StartInput`<sup>Optional</sup> <a name="StartInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput"></a>

```csharp
public string StartInput { get; }
```

- *Type:* string

---

##### `End`<sup>Required</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```csharp
public string End { get; }
```

- *Type:* string

---

##### `Start`<sup>Required</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```csharp
public string Start { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAt InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>

---


### SecurityhubInsightFiltersIdList <a name="SecurityhubInsightFiltersIdList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersIdList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get"></a>

```csharp
private SecurityhubInsightFiltersIdOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersId[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---


### SecurityhubInsightFiltersIdOutputReference <a name="SecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersIdOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison">ResetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComparison` <a name="ResetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison"></a>

```csharp
private void ResetComparison()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput">ComparisonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison">Comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ComparisonInput`<sup>Optional</sup> <a name="ComparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput"></a>

```csharp
public string ComparisonInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```csharp
public string Comparison { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersId InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>

---


### SecurityhubInsightFiltersKeywordList <a name="SecurityhubInsightFiltersKeywordList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersKeywordList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get"></a>

```csharp
private SecurityhubInsightFiltersKeywordOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersKeyword[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---


### SecurityhubInsightFiltersKeywordOutputReference <a name="SecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersKeywordOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersKeyword InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>

---


### SecurityhubInsightFiltersNetworkSourceIpV4List <a name="SecurityhubInsightFiltersNetworkSourceIpV4List" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceIpV4List(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get"></a>

```csharp
private SecurityhubInsightFiltersNetworkSourceIpV4OutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---


### SecurityhubInsightFiltersNetworkSourceIpV4OutputReference <a name="SecurityhubInsightFiltersNetworkSourceIpV4OutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersNetworkSourceIpV4OutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr">ResetCidr</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCidr` <a name="ResetCidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr"></a>

```csharp
private void ResetCidr()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput">CidrInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr">Cidr</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CidrInput`<sup>Optional</sup> <a name="CidrInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput"></a>

```csharp
public string CidrInput { get; }
```

- *Type:* string

---

##### `Cidr`<sup>Required</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr"></a>

```csharp
public string Cidr { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4 InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>

---


### SecurityhubInsightFiltersOutputReference <a name="SecurityhubInsightFiltersOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId">PutAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName">PutAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName">PutCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId">PutComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId">PutComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName">PutComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue">PutComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus">PutComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence">PutConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt">PutCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality">PutCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription">PutDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence">PutFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality">PutFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId">PutFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn">PutFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel">PutFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal">PutFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes">PutFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt">PutFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId">PutGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId">PutId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword">PutKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt">PutLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName">PutMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath">PutMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState">PutMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType">PutMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain">PutNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4">PutNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6">PutNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort">PutNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection">PutNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol">PutNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain">PutNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4">PutNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6">PutNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac">PutNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort">PutNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText">PutNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt">PutNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy">PutNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt">PutProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName">PutProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid">PutProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath">PutProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid">PutProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt">PutProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn">PutProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields">PutProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName">PutProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText">PutRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState">PutRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion">PutRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId">PutRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn">PutRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn">PutResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName">PutResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn">PutResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId">PutResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses">PutResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses">PutResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName">PutResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt">PutResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId">PutResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType">PutResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId">PutResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt">PutResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName">PutResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus">PutResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName">PutResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName">PutResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId">PutResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName">PutResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId">PutResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName">PutResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt">PutResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName">PutResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther">PutResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId">PutResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition">PutResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion">PutResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags">PutResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType">PutResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample">PutSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel">PutSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized">PutSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct">PutSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl">PutSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory">PutThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt">PutThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource">PutThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl">PutThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType">PutThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue">PutThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle">PutTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType">PutType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt">PutUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields">PutUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState">PutVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable">PutVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable">PutVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState">PutWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus">PutWorkflowStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId">ResetAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName">ResetAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName">ResetCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId">ResetComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId">ResetComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName">ResetComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue">ResetComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus">ResetComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence">ResetConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt">ResetCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality">ResetCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence">ResetFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality">ResetFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId">ResetFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn">ResetFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel">ResetFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal">ResetFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes">ResetFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt">ResetFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId">ResetGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword">ResetKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt">ResetLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName">ResetMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath">ResetMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState">ResetMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType">ResetMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain">ResetNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4">ResetNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6">ResetNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort">ResetNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection">ResetNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol">ResetNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain">ResetNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4">ResetNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6">ResetNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac">ResetNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort">ResetNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText">ResetNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt">ResetNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy">ResetNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt">ResetProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName">ResetProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid">ResetProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath">ResetProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid">ResetProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt">ResetProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn">ResetProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields">ResetProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName">ResetProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText">ResetRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState">ResetRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId">ResetRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn">ResetRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn">ResetResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName">ResetResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn">ResetResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId">ResetResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses">ResetResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses">ResetResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName">ResetResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt">ResetResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId">ResetResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType">ResetResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId">ResetResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt">ResetResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName">ResetResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus">ResetResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName">ResetResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName">ResetResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId">ResetResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName">ResetResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId">ResetResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName">ResetResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt">ResetResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName">ResetResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther">ResetResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId">ResetResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition">ResetResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion">ResetResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags">ResetResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType">ResetResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample">ResetSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel">ResetSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized">ResetSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct">ResetSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl">ResetSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory">ResetThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt">ResetThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource">ResetThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl">ResetThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType">ResetThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue">ResetThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle">ResetTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt">ResetUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields">ResetUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState">ResetVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable">ResetVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable">ResetVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState">ResetWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus">ResetWorkflowStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAwsAccountId` <a name="PutAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId"></a>

```csharp
private void PutAwsAccountId(IResolvable|SecurityhubInsightFiltersAwsAccountId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

---

##### `PutAwsAccountName` <a name="PutAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName"></a>

```csharp
private void PutAwsAccountName(IResolvable|SecurityhubInsightFiltersAwsAccountName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

---

##### `PutCompanyName` <a name="PutCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName"></a>

```csharp
private void PutCompanyName(IResolvable|SecurityhubInsightFiltersCompanyName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

---

##### `PutComplianceAssociatedStandardsId` <a name="PutComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId"></a>

```csharp
private void PutComplianceAssociatedStandardsId(IResolvable|SecurityhubInsightFiltersComplianceAssociatedStandardsId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

---

##### `PutComplianceSecurityControlId` <a name="PutComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId"></a>

```csharp
private void PutComplianceSecurityControlId(IResolvable|SecurityhubInsightFiltersComplianceSecurityControlId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

---

##### `PutComplianceSecurityControlParametersName` <a name="PutComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName"></a>

```csharp
private void PutComplianceSecurityControlParametersName(IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

---

##### `PutComplianceSecurityControlParametersValue` <a name="PutComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue"></a>

```csharp
private void PutComplianceSecurityControlParametersValue(IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersValue[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

---

##### `PutComplianceStatus` <a name="PutComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus"></a>

```csharp
private void PutComplianceStatus(IResolvable|SecurityhubInsightFiltersComplianceStatus[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

---

##### `PutConfidence` <a name="PutConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence"></a>

```csharp
private void PutConfidence(IResolvable|SecurityhubInsightFiltersConfidence[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---

##### `PutCreatedAt` <a name="PutCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt"></a>

```csharp
private void PutCreatedAt(IResolvable|SecurityhubInsightFiltersCreatedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---

##### `PutCriticality` <a name="PutCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality"></a>

```csharp
private void PutCriticality(IResolvable|SecurityhubInsightFiltersCriticality[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

---

##### `PutDescription` <a name="PutDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription"></a>

```csharp
private void PutDescription(IResolvable|SecurityhubInsightFiltersDescription[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

---

##### `PutFindingProviderFieldsConfidence` <a name="PutFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence"></a>

```csharp
private void PutFindingProviderFieldsConfidence(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsConfidence[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

---

##### `PutFindingProviderFieldsCriticality` <a name="PutFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality"></a>

```csharp
private void PutFindingProviderFieldsCriticality(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsCriticality[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

---

##### `PutFindingProviderFieldsRelatedFindingsId` <a name="PutFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId"></a>

```csharp
private void PutFindingProviderFieldsRelatedFindingsId(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

---

##### `PutFindingProviderFieldsRelatedFindingsProductArn` <a name="PutFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn"></a>

```csharp
private void PutFindingProviderFieldsRelatedFindingsProductArn(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

---

##### `PutFindingProviderFieldsSeverityLabel` <a name="PutFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel"></a>

```csharp
private void PutFindingProviderFieldsSeverityLabel(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

---

##### `PutFindingProviderFieldsSeverityOriginal` <a name="PutFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal"></a>

```csharp
private void PutFindingProviderFieldsSeverityOriginal(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

---

##### `PutFindingProviderFieldsTypes` <a name="PutFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes"></a>

```csharp
private void PutFindingProviderFieldsTypes(IResolvable|SecurityhubInsightFiltersFindingProviderFieldsTypes[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

---

##### `PutFirstObservedAt` <a name="PutFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt"></a>

```csharp
private void PutFirstObservedAt(IResolvable|SecurityhubInsightFiltersFirstObservedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

---

##### `PutGeneratorId` <a name="PutGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId"></a>

```csharp
private void PutGeneratorId(IResolvable|SecurityhubInsightFiltersGeneratorId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

---

##### `PutId` <a name="PutId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId"></a>

```csharp
private void PutId(IResolvable|SecurityhubInsightFiltersId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---

##### `PutKeyword` <a name="PutKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword"></a>

```csharp
private void PutKeyword(IResolvable|SecurityhubInsightFiltersKeyword[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---

##### `PutLastObservedAt` <a name="PutLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt"></a>

```csharp
private void PutLastObservedAt(IResolvable|SecurityhubInsightFiltersLastObservedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

---

##### `PutMalwareName` <a name="PutMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName"></a>

```csharp
private void PutMalwareName(IResolvable|SecurityhubInsightFiltersMalwareName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

---

##### `PutMalwarePath` <a name="PutMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath"></a>

```csharp
private void PutMalwarePath(IResolvable|SecurityhubInsightFiltersMalwarePath[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

---

##### `PutMalwareState` <a name="PutMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState"></a>

```csharp
private void PutMalwareState(IResolvable|SecurityhubInsightFiltersMalwareState[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

---

##### `PutMalwareType` <a name="PutMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType"></a>

```csharp
private void PutMalwareType(IResolvable|SecurityhubInsightFiltersMalwareType[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

---

##### `PutNetworkDestinationDomain` <a name="PutNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain"></a>

```csharp
private void PutNetworkDestinationDomain(IResolvable|SecurityhubInsightFiltersNetworkDestinationDomain[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

---

##### `PutNetworkDestinationIpV4` <a name="PutNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4"></a>

```csharp
private void PutNetworkDestinationIpV4(IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV4[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

---

##### `PutNetworkDestinationIpV6` <a name="PutNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6"></a>

```csharp
private void PutNetworkDestinationIpV6(IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV6[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

---

##### `PutNetworkDestinationPort` <a name="PutNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort"></a>

```csharp
private void PutNetworkDestinationPort(IResolvable|SecurityhubInsightFiltersNetworkDestinationPort[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

---

##### `PutNetworkDirection` <a name="PutNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection"></a>

```csharp
private void PutNetworkDirection(IResolvable|SecurityhubInsightFiltersNetworkDirection[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

---

##### `PutNetworkProtocol` <a name="PutNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol"></a>

```csharp
private void PutNetworkProtocol(IResolvable|SecurityhubInsightFiltersNetworkProtocol[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

---

##### `PutNetworkSourceDomain` <a name="PutNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain"></a>

```csharp
private void PutNetworkSourceDomain(IResolvable|SecurityhubInsightFiltersNetworkSourceDomain[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

---

##### `PutNetworkSourceIpV4` <a name="PutNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4"></a>

```csharp
private void PutNetworkSourceIpV4(IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---

##### `PutNetworkSourceIpV6` <a name="PutNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6"></a>

```csharp
private void PutNetworkSourceIpV6(IResolvable|SecurityhubInsightFiltersNetworkSourceIpV6[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

---

##### `PutNetworkSourceMac` <a name="PutNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac"></a>

```csharp
private void PutNetworkSourceMac(IResolvable|SecurityhubInsightFiltersNetworkSourceMac[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

---

##### `PutNetworkSourcePort` <a name="PutNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort"></a>

```csharp
private void PutNetworkSourcePort(IResolvable|SecurityhubInsightFiltersNetworkSourcePort[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

---

##### `PutNoteText` <a name="PutNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText"></a>

```csharp
private void PutNoteText(IResolvable|SecurityhubInsightFiltersNoteText[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

---

##### `PutNoteUpdatedAt` <a name="PutNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt"></a>

```csharp
private void PutNoteUpdatedAt(IResolvable|SecurityhubInsightFiltersNoteUpdatedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

---

##### `PutNoteUpdatedBy` <a name="PutNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy"></a>

```csharp
private void PutNoteUpdatedBy(IResolvable|SecurityhubInsightFiltersNoteUpdatedBy[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

---

##### `PutProcessLaunchedAt` <a name="PutProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt"></a>

```csharp
private void PutProcessLaunchedAt(IResolvable|SecurityhubInsightFiltersProcessLaunchedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

---

##### `PutProcessName` <a name="PutProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName"></a>

```csharp
private void PutProcessName(IResolvable|SecurityhubInsightFiltersProcessName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

---

##### `PutProcessParentPid` <a name="PutProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid"></a>

```csharp
private void PutProcessParentPid(IResolvable|SecurityhubInsightFiltersProcessParentPid[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

---

##### `PutProcessPath` <a name="PutProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath"></a>

```csharp
private void PutProcessPath(IResolvable|SecurityhubInsightFiltersProcessPath[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

---

##### `PutProcessPid` <a name="PutProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid"></a>

```csharp
private void PutProcessPid(IResolvable|SecurityhubInsightFiltersProcessPid[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

---

##### `PutProcessTerminatedAt` <a name="PutProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt"></a>

```csharp
private void PutProcessTerminatedAt(IResolvable|SecurityhubInsightFiltersProcessTerminatedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

---

##### `PutProductArn` <a name="PutProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn"></a>

```csharp
private void PutProductArn(IResolvable|SecurityhubInsightFiltersProductArn[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

---

##### `PutProductFields` <a name="PutProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields"></a>

```csharp
private void PutProductFields(IResolvable|SecurityhubInsightFiltersProductFields[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

---

##### `PutProductName` <a name="PutProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName"></a>

```csharp
private void PutProductName(IResolvable|SecurityhubInsightFiltersProductName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

---

##### `PutRecommendationText` <a name="PutRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText"></a>

```csharp
private void PutRecommendationText(IResolvable|SecurityhubInsightFiltersRecommendationText[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

---

##### `PutRecordState` <a name="PutRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState"></a>

```csharp
private void PutRecordState(IResolvable|SecurityhubInsightFiltersRecordState[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

---

##### `PutRegion` <a name="PutRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion"></a>

```csharp
private void PutRegion(IResolvable|SecurityhubInsightFiltersRegion[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

---

##### `PutRelatedFindingsId` <a name="PutRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId"></a>

```csharp
private void PutRelatedFindingsId(IResolvable|SecurityhubInsightFiltersRelatedFindingsId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

---

##### `PutRelatedFindingsProductArn` <a name="PutRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn"></a>

```csharp
private void PutRelatedFindingsProductArn(IResolvable|SecurityhubInsightFiltersRelatedFindingsProductArn[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

---

##### `PutResourceApplicationArn` <a name="PutResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn"></a>

```csharp
private void PutResourceApplicationArn(IResolvable|SecurityhubInsightFiltersResourceApplicationArn[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

---

##### `PutResourceApplicationName` <a name="PutResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName"></a>

```csharp
private void PutResourceApplicationName(IResolvable|SecurityhubInsightFiltersResourceApplicationName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

---

##### `PutResourceAwsEc2InstanceIamInstanceProfileArn` <a name="PutResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```csharp
private void PutResourceAwsEc2InstanceIamInstanceProfileArn(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

---

##### `PutResourceAwsEc2InstanceImageId` <a name="PutResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId"></a>

```csharp
private void PutResourceAwsEc2InstanceImageId(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

---

##### `PutResourceAwsEc2InstanceIpV4Addresses` <a name="PutResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses"></a>

```csharp
private void PutResourceAwsEc2InstanceIpV4Addresses(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

---

##### `PutResourceAwsEc2InstanceIpV6Addresses` <a name="PutResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses"></a>

```csharp
private void PutResourceAwsEc2InstanceIpV6Addresses(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

---

##### `PutResourceAwsEc2InstanceKeyName` <a name="PutResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName"></a>

```csharp
private void PutResourceAwsEc2InstanceKeyName(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

---

##### `PutResourceAwsEc2InstanceLaunchedAt` <a name="PutResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt"></a>

```csharp
private void PutResourceAwsEc2InstanceLaunchedAt(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

---

##### `PutResourceAwsEc2InstanceSubnetId` <a name="PutResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId"></a>

```csharp
private void PutResourceAwsEc2InstanceSubnetId(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

---

##### `PutResourceAwsEc2InstanceType` <a name="PutResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType"></a>

```csharp
private void PutResourceAwsEc2InstanceType(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceType[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

---

##### `PutResourceAwsEc2InstanceVpcId` <a name="PutResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId"></a>

```csharp
private void PutResourceAwsEc2InstanceVpcId(IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

---

##### `PutResourceAwsIamAccessKeyCreatedAt` <a name="PutResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt"></a>

```csharp
private void PutResourceAwsIamAccessKeyCreatedAt(IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

---

##### `PutResourceAwsIamAccessKeyPrincipalName` <a name="PutResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName"></a>

```csharp
private void PutResourceAwsIamAccessKeyPrincipalName(IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

---

##### `PutResourceAwsIamAccessKeyStatus` <a name="PutResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus"></a>

```csharp
private void PutResourceAwsIamAccessKeyStatus(IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

---

##### `PutResourceAwsIamAccessKeyUserName` <a name="PutResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName"></a>

```csharp
private void PutResourceAwsIamAccessKeyUserName(IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

---

##### `PutResourceAwsIamUserUserName` <a name="PutResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName"></a>

```csharp
private void PutResourceAwsIamUserUserName(IResolvable|SecurityhubInsightFiltersResourceAwsIamUserUserName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

---

##### `PutResourceAwsS3BucketOwnerId` <a name="PutResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId"></a>

```csharp
private void PutResourceAwsS3BucketOwnerId(IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

---

##### `PutResourceAwsS3BucketOwnerName` <a name="PutResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName"></a>

```csharp
private void PutResourceAwsS3BucketOwnerName(IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

---

##### `PutResourceContainerImageId` <a name="PutResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId"></a>

```csharp
private void PutResourceContainerImageId(IResolvable|SecurityhubInsightFiltersResourceContainerImageId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

---

##### `PutResourceContainerImageName` <a name="PutResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName"></a>

```csharp
private void PutResourceContainerImageName(IResolvable|SecurityhubInsightFiltersResourceContainerImageName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

---

##### `PutResourceContainerLaunchedAt` <a name="PutResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt"></a>

```csharp
private void PutResourceContainerLaunchedAt(IResolvable|SecurityhubInsightFiltersResourceContainerLaunchedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

---

##### `PutResourceContainerName` <a name="PutResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName"></a>

```csharp
private void PutResourceContainerName(IResolvable|SecurityhubInsightFiltersResourceContainerName[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

---

##### `PutResourceDetailsOther` <a name="PutResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther"></a>

```csharp
private void PutResourceDetailsOther(IResolvable|SecurityhubInsightFiltersResourceDetailsOther[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

---

##### `PutResourceId` <a name="PutResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId"></a>

```csharp
private void PutResourceId(IResolvable|SecurityhubInsightFiltersResourceId[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

---

##### `PutResourcePartition` <a name="PutResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition"></a>

```csharp
private void PutResourcePartition(IResolvable|SecurityhubInsightFiltersResourcePartition[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

---

##### `PutResourceRegion` <a name="PutResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion"></a>

```csharp
private void PutResourceRegion(IResolvable|SecurityhubInsightFiltersResourceRegion[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

---

##### `PutResourceTags` <a name="PutResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags"></a>

```csharp
private void PutResourceTags(IResolvable|SecurityhubInsightFiltersResourceTags[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---

##### `PutResourceType` <a name="PutResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType"></a>

```csharp
private void PutResourceType(IResolvable|SecurityhubInsightFiltersResourceType[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

---

##### `PutSample` <a name="PutSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample"></a>

```csharp
private void PutSample(IResolvable|SecurityhubInsightFiltersSample[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---

##### `PutSeverityLabel` <a name="PutSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel"></a>

```csharp
private void PutSeverityLabel(IResolvable|SecurityhubInsightFiltersSeverityLabel[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

---

##### `PutSeverityNormalized` <a name="PutSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized"></a>

```csharp
private void PutSeverityNormalized(IResolvable|SecurityhubInsightFiltersSeverityNormalized[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

---

##### `PutSeverityProduct` <a name="PutSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct"></a>

```csharp
private void PutSeverityProduct(IResolvable|SecurityhubInsightFiltersSeverityProduct[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

---

##### `PutSourceUrl` <a name="PutSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl"></a>

```csharp
private void PutSourceUrl(IResolvable|SecurityhubInsightFiltersSourceUrl[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

---

##### `PutThreatIntelIndicatorCategory` <a name="PutThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory"></a>

```csharp
private void PutThreatIntelIndicatorCategory(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorCategory[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

---

##### `PutThreatIntelIndicatorLastObservedAt` <a name="PutThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt"></a>

```csharp
private void PutThreatIntelIndicatorLastObservedAt(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

---

##### `PutThreatIntelIndicatorSource` <a name="PutThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource"></a>

```csharp
private void PutThreatIntelIndicatorSource(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSource[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

---

##### `PutThreatIntelIndicatorSourceUrl` <a name="PutThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl"></a>

```csharp
private void PutThreatIntelIndicatorSourceUrl(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

---

##### `PutThreatIntelIndicatorType` <a name="PutThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType"></a>

```csharp
private void PutThreatIntelIndicatorType(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorType[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

---

##### `PutThreatIntelIndicatorValue` <a name="PutThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue"></a>

```csharp
private void PutThreatIntelIndicatorValue(IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorValue[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

---

##### `PutTitle` <a name="PutTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle"></a>

```csharp
private void PutTitle(IResolvable|SecurityhubInsightFiltersTitle[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

---

##### `PutType` <a name="PutType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType"></a>

```csharp
private void PutType(IResolvable|SecurityhubInsightFiltersType[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

---

##### `PutUpdatedAt` <a name="PutUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt"></a>

```csharp
private void PutUpdatedAt(IResolvable|SecurityhubInsightFiltersUpdatedAt[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

---

##### `PutUserDefinedFields` <a name="PutUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields"></a>

```csharp
private void PutUserDefinedFields(IResolvable|SecurityhubInsightFiltersUserDefinedFields[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

---

##### `PutVerificationState` <a name="PutVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState"></a>

```csharp
private void PutVerificationState(IResolvable|SecurityhubInsightFiltersVerificationState[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

---

##### `PutVulnerabilitiesExploitAvailable` <a name="PutVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable"></a>

```csharp
private void PutVulnerabilitiesExploitAvailable(IResolvable|SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

---

##### `PutVulnerabilitiesFixAvailable` <a name="PutVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable"></a>

```csharp
private void PutVulnerabilitiesFixAvailable(IResolvable|SecurityhubInsightFiltersVulnerabilitiesFixAvailable[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

---

##### `PutWorkflowState` <a name="PutWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState"></a>

```csharp
private void PutWorkflowState(IResolvable|SecurityhubInsightFiltersWorkflowState[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

---

##### `PutWorkflowStatus` <a name="PutWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus"></a>

```csharp
private void PutWorkflowStatus(IResolvable|SecurityhubInsightFiltersWorkflowStatus[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

---

##### `ResetAwsAccountId` <a name="ResetAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId"></a>

```csharp
private void ResetAwsAccountId()
```

##### `ResetAwsAccountName` <a name="ResetAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName"></a>

```csharp
private void ResetAwsAccountName()
```

##### `ResetCompanyName` <a name="ResetCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName"></a>

```csharp
private void ResetCompanyName()
```

##### `ResetComplianceAssociatedStandardsId` <a name="ResetComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId"></a>

```csharp
private void ResetComplianceAssociatedStandardsId()
```

##### `ResetComplianceSecurityControlId` <a name="ResetComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId"></a>

```csharp
private void ResetComplianceSecurityControlId()
```

##### `ResetComplianceSecurityControlParametersName` <a name="ResetComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName"></a>

```csharp
private void ResetComplianceSecurityControlParametersName()
```

##### `ResetComplianceSecurityControlParametersValue` <a name="ResetComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue"></a>

```csharp
private void ResetComplianceSecurityControlParametersValue()
```

##### `ResetComplianceStatus` <a name="ResetComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus"></a>

```csharp
private void ResetComplianceStatus()
```

##### `ResetConfidence` <a name="ResetConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence"></a>

```csharp
private void ResetConfidence()
```

##### `ResetCreatedAt` <a name="ResetCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt"></a>

```csharp
private void ResetCreatedAt()
```

##### `ResetCriticality` <a name="ResetCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality"></a>

```csharp
private void ResetCriticality()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription"></a>

```csharp
private void ResetDescription()
```

##### `ResetFindingProviderFieldsConfidence` <a name="ResetFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence"></a>

```csharp
private void ResetFindingProviderFieldsConfidence()
```

##### `ResetFindingProviderFieldsCriticality` <a name="ResetFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality"></a>

```csharp
private void ResetFindingProviderFieldsCriticality()
```

##### `ResetFindingProviderFieldsRelatedFindingsId` <a name="ResetFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId"></a>

```csharp
private void ResetFindingProviderFieldsRelatedFindingsId()
```

##### `ResetFindingProviderFieldsRelatedFindingsProductArn` <a name="ResetFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn"></a>

```csharp
private void ResetFindingProviderFieldsRelatedFindingsProductArn()
```

##### `ResetFindingProviderFieldsSeverityLabel` <a name="ResetFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel"></a>

```csharp
private void ResetFindingProviderFieldsSeverityLabel()
```

##### `ResetFindingProviderFieldsSeverityOriginal` <a name="ResetFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal"></a>

```csharp
private void ResetFindingProviderFieldsSeverityOriginal()
```

##### `ResetFindingProviderFieldsTypes` <a name="ResetFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes"></a>

```csharp
private void ResetFindingProviderFieldsTypes()
```

##### `ResetFirstObservedAt` <a name="ResetFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt"></a>

```csharp
private void ResetFirstObservedAt()
```

##### `ResetGeneratorId` <a name="ResetGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId"></a>

```csharp
private void ResetGeneratorId()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId"></a>

```csharp
private void ResetId()
```

##### `ResetKeyword` <a name="ResetKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword"></a>

```csharp
private void ResetKeyword()
```

##### `ResetLastObservedAt` <a name="ResetLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt"></a>

```csharp
private void ResetLastObservedAt()
```

##### `ResetMalwareName` <a name="ResetMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName"></a>

```csharp
private void ResetMalwareName()
```

##### `ResetMalwarePath` <a name="ResetMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath"></a>

```csharp
private void ResetMalwarePath()
```

##### `ResetMalwareState` <a name="ResetMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState"></a>

```csharp
private void ResetMalwareState()
```

##### `ResetMalwareType` <a name="ResetMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType"></a>

```csharp
private void ResetMalwareType()
```

##### `ResetNetworkDestinationDomain` <a name="ResetNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain"></a>

```csharp
private void ResetNetworkDestinationDomain()
```

##### `ResetNetworkDestinationIpV4` <a name="ResetNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4"></a>

```csharp
private void ResetNetworkDestinationIpV4()
```

##### `ResetNetworkDestinationIpV6` <a name="ResetNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6"></a>

```csharp
private void ResetNetworkDestinationIpV6()
```

##### `ResetNetworkDestinationPort` <a name="ResetNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort"></a>

```csharp
private void ResetNetworkDestinationPort()
```

##### `ResetNetworkDirection` <a name="ResetNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection"></a>

```csharp
private void ResetNetworkDirection()
```

##### `ResetNetworkProtocol` <a name="ResetNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol"></a>

```csharp
private void ResetNetworkProtocol()
```

##### `ResetNetworkSourceDomain` <a name="ResetNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain"></a>

```csharp
private void ResetNetworkSourceDomain()
```

##### `ResetNetworkSourceIpV4` <a name="ResetNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4"></a>

```csharp
private void ResetNetworkSourceIpV4()
```

##### `ResetNetworkSourceIpV6` <a name="ResetNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6"></a>

```csharp
private void ResetNetworkSourceIpV6()
```

##### `ResetNetworkSourceMac` <a name="ResetNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac"></a>

```csharp
private void ResetNetworkSourceMac()
```

##### `ResetNetworkSourcePort` <a name="ResetNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort"></a>

```csharp
private void ResetNetworkSourcePort()
```

##### `ResetNoteText` <a name="ResetNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText"></a>

```csharp
private void ResetNoteText()
```

##### `ResetNoteUpdatedAt` <a name="ResetNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt"></a>

```csharp
private void ResetNoteUpdatedAt()
```

##### `ResetNoteUpdatedBy` <a name="ResetNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy"></a>

```csharp
private void ResetNoteUpdatedBy()
```

##### `ResetProcessLaunchedAt` <a name="ResetProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt"></a>

```csharp
private void ResetProcessLaunchedAt()
```

##### `ResetProcessName` <a name="ResetProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName"></a>

```csharp
private void ResetProcessName()
```

##### `ResetProcessParentPid` <a name="ResetProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid"></a>

```csharp
private void ResetProcessParentPid()
```

##### `ResetProcessPath` <a name="ResetProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath"></a>

```csharp
private void ResetProcessPath()
```

##### `ResetProcessPid` <a name="ResetProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid"></a>

```csharp
private void ResetProcessPid()
```

##### `ResetProcessTerminatedAt` <a name="ResetProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt"></a>

```csharp
private void ResetProcessTerminatedAt()
```

##### `ResetProductArn` <a name="ResetProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn"></a>

```csharp
private void ResetProductArn()
```

##### `ResetProductFields` <a name="ResetProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields"></a>

```csharp
private void ResetProductFields()
```

##### `ResetProductName` <a name="ResetProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName"></a>

```csharp
private void ResetProductName()
```

##### `ResetRecommendationText` <a name="ResetRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText"></a>

```csharp
private void ResetRecommendationText()
```

##### `ResetRecordState` <a name="ResetRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState"></a>

```csharp
private void ResetRecordState()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion"></a>

```csharp
private void ResetRegion()
```

##### `ResetRelatedFindingsId` <a name="ResetRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId"></a>

```csharp
private void ResetRelatedFindingsId()
```

##### `ResetRelatedFindingsProductArn` <a name="ResetRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn"></a>

```csharp
private void ResetRelatedFindingsProductArn()
```

##### `ResetResourceApplicationArn` <a name="ResetResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn"></a>

```csharp
private void ResetResourceApplicationArn()
```

##### `ResetResourceApplicationName` <a name="ResetResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName"></a>

```csharp
private void ResetResourceApplicationName()
```

##### `ResetResourceAwsEc2InstanceIamInstanceProfileArn` <a name="ResetResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```csharp
private void ResetResourceAwsEc2InstanceIamInstanceProfileArn()
```

##### `ResetResourceAwsEc2InstanceImageId` <a name="ResetResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId"></a>

```csharp
private void ResetResourceAwsEc2InstanceImageId()
```

##### `ResetResourceAwsEc2InstanceIpV4Addresses` <a name="ResetResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses"></a>

```csharp
private void ResetResourceAwsEc2InstanceIpV4Addresses()
```

##### `ResetResourceAwsEc2InstanceIpV6Addresses` <a name="ResetResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses"></a>

```csharp
private void ResetResourceAwsEc2InstanceIpV6Addresses()
```

##### `ResetResourceAwsEc2InstanceKeyName` <a name="ResetResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName"></a>

```csharp
private void ResetResourceAwsEc2InstanceKeyName()
```

##### `ResetResourceAwsEc2InstanceLaunchedAt` <a name="ResetResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt"></a>

```csharp
private void ResetResourceAwsEc2InstanceLaunchedAt()
```

##### `ResetResourceAwsEc2InstanceSubnetId` <a name="ResetResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId"></a>

```csharp
private void ResetResourceAwsEc2InstanceSubnetId()
```

##### `ResetResourceAwsEc2InstanceType` <a name="ResetResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType"></a>

```csharp
private void ResetResourceAwsEc2InstanceType()
```

##### `ResetResourceAwsEc2InstanceVpcId` <a name="ResetResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId"></a>

```csharp
private void ResetResourceAwsEc2InstanceVpcId()
```

##### `ResetResourceAwsIamAccessKeyCreatedAt` <a name="ResetResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt"></a>

```csharp
private void ResetResourceAwsIamAccessKeyCreatedAt()
```

##### `ResetResourceAwsIamAccessKeyPrincipalName` <a name="ResetResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName"></a>

```csharp
private void ResetResourceAwsIamAccessKeyPrincipalName()
```

##### `ResetResourceAwsIamAccessKeyStatus` <a name="ResetResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus"></a>

```csharp
private void ResetResourceAwsIamAccessKeyStatus()
```

##### `ResetResourceAwsIamAccessKeyUserName` <a name="ResetResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName"></a>

```csharp
private void ResetResourceAwsIamAccessKeyUserName()
```

##### `ResetResourceAwsIamUserUserName` <a name="ResetResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName"></a>

```csharp
private void ResetResourceAwsIamUserUserName()
```

##### `ResetResourceAwsS3BucketOwnerId` <a name="ResetResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId"></a>

```csharp
private void ResetResourceAwsS3BucketOwnerId()
```

##### `ResetResourceAwsS3BucketOwnerName` <a name="ResetResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName"></a>

```csharp
private void ResetResourceAwsS3BucketOwnerName()
```

##### `ResetResourceContainerImageId` <a name="ResetResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId"></a>

```csharp
private void ResetResourceContainerImageId()
```

##### `ResetResourceContainerImageName` <a name="ResetResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName"></a>

```csharp
private void ResetResourceContainerImageName()
```

##### `ResetResourceContainerLaunchedAt` <a name="ResetResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt"></a>

```csharp
private void ResetResourceContainerLaunchedAt()
```

##### `ResetResourceContainerName` <a name="ResetResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName"></a>

```csharp
private void ResetResourceContainerName()
```

##### `ResetResourceDetailsOther` <a name="ResetResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther"></a>

```csharp
private void ResetResourceDetailsOther()
```

##### `ResetResourceId` <a name="ResetResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId"></a>

```csharp
private void ResetResourceId()
```

##### `ResetResourcePartition` <a name="ResetResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition"></a>

```csharp
private void ResetResourcePartition()
```

##### `ResetResourceRegion` <a name="ResetResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion"></a>

```csharp
private void ResetResourceRegion()
```

##### `ResetResourceTags` <a name="ResetResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags"></a>

```csharp
private void ResetResourceTags()
```

##### `ResetResourceType` <a name="ResetResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType"></a>

```csharp
private void ResetResourceType()
```

##### `ResetSample` <a name="ResetSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample"></a>

```csharp
private void ResetSample()
```

##### `ResetSeverityLabel` <a name="ResetSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel"></a>

```csharp
private void ResetSeverityLabel()
```

##### `ResetSeverityNormalized` <a name="ResetSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized"></a>

```csharp
private void ResetSeverityNormalized()
```

##### `ResetSeverityProduct` <a name="ResetSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct"></a>

```csharp
private void ResetSeverityProduct()
```

##### `ResetSourceUrl` <a name="ResetSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl"></a>

```csharp
private void ResetSourceUrl()
```

##### `ResetThreatIntelIndicatorCategory` <a name="ResetThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory"></a>

```csharp
private void ResetThreatIntelIndicatorCategory()
```

##### `ResetThreatIntelIndicatorLastObservedAt` <a name="ResetThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt"></a>

```csharp
private void ResetThreatIntelIndicatorLastObservedAt()
```

##### `ResetThreatIntelIndicatorSource` <a name="ResetThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource"></a>

```csharp
private void ResetThreatIntelIndicatorSource()
```

##### `ResetThreatIntelIndicatorSourceUrl` <a name="ResetThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl"></a>

```csharp
private void ResetThreatIntelIndicatorSourceUrl()
```

##### `ResetThreatIntelIndicatorType` <a name="ResetThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType"></a>

```csharp
private void ResetThreatIntelIndicatorType()
```

##### `ResetThreatIntelIndicatorValue` <a name="ResetThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue"></a>

```csharp
private void ResetThreatIntelIndicatorValue()
```

##### `ResetTitle` <a name="ResetTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle"></a>

```csharp
private void ResetTitle()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType"></a>

```csharp
private void ResetType()
```

##### `ResetUpdatedAt` <a name="ResetUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt"></a>

```csharp
private void ResetUpdatedAt()
```

##### `ResetUserDefinedFields` <a name="ResetUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields"></a>

```csharp
private void ResetUserDefinedFields()
```

##### `ResetVerificationState` <a name="ResetVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState"></a>

```csharp
private void ResetVerificationState()
```

##### `ResetVulnerabilitiesExploitAvailable` <a name="ResetVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable"></a>

```csharp
private void ResetVulnerabilitiesExploitAvailable()
```

##### `ResetVulnerabilitiesFixAvailable` <a name="ResetVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable"></a>

```csharp
private void ResetVulnerabilitiesFixAvailable()
```

##### `ResetWorkflowState` <a name="ResetWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState"></a>

```csharp
private void ResetWorkflowState()
```

##### `ResetWorkflowStatus` <a name="ResetWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus"></a>

```csharp
private void ResetWorkflowStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId">AwsAccountId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName">AwsAccountName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName">CompanyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">ComplianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">ComplianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">ComplianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">ComplianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus">ComplianceStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence">Confidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt">CreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality">Criticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description">Description</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">FindingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">FindingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">FindingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">FindingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">FindingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">FindingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">FindingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt">FirstObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId">GeneratorId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id">Id</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword">Keyword</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt">LastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName">MalwareName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath">MalwarePath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState">MalwareState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType">MalwareType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">NetworkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4">NetworkDestinationIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6">NetworkDestinationIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort">NetworkDestinationPort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection">NetworkDirection</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol">NetworkProtocol</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain">NetworkSourceDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4">NetworkSourceIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6">NetworkSourceIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac">NetworkSourceMac</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort">NetworkSourcePort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText">NoteText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">NoteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">NoteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt">ProcessLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName">ProcessName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid">ProcessParentPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath">ProcessPath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid">ProcessPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt">ProcessTerminatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn">ProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields">ProductFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName">ProductName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText">RecommendationText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState">RecordState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region">Region</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId">RelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">RelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn">ResourceApplicationArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName">ResourceApplicationName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">ResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">ResourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses">ResourceAwsEc2InstanceIpV4Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses">ResourceAwsEc2InstanceIpV6Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">ResourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">ResourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">ResourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">ResourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">ResourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">ResourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName">ResourceAwsIamAccessKeyPrincipalName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">ResourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">ResourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName">ResourceAwsIamUserUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">ResourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">ResourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">ResourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">ResourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">ResourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName">ResourceContainerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">ResourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId">ResourceId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition">ResourcePartition</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion">ResourceRegion</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags">ResourceTags</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType">ResourceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample">Sample</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel">SeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized">SeverityNormalized</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct">SeverityProduct</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl">SourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">ThreatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">ThreatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">ThreatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">ThreatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">ThreatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">ThreatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title">Title</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type">Type</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt">UpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields">UserDefinedFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState">VerificationState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable">VulnerabilitiesExploitAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable">VulnerabilitiesFixAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState">WorkflowState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus">WorkflowStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput">AwsAccountIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput">AwsAccountNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput">CompanyNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput">ComplianceAssociatedStandardsIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput">ComplianceSecurityControlIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput">ComplianceSecurityControlParametersNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput">ComplianceSecurityControlParametersValueInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput">ComplianceStatusInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput">ConfidenceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput">CreatedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput">CriticalityInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput">FindingProviderFieldsConfidenceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput">FindingProviderFieldsCriticalityInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput">FindingProviderFieldsRelatedFindingsIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput">FindingProviderFieldsRelatedFindingsProductArnInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput">FindingProviderFieldsSeverityLabelInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput">FindingProviderFieldsSeverityOriginalInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput">FindingProviderFieldsTypesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput">FirstObservedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput">GeneratorIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput">IdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput">KeywordInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput">LastObservedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput">MalwareNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput">MalwarePathInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput">MalwareStateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput">MalwareTypeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput">NetworkDestinationDomainInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input">NetworkDestinationIpV4Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input">NetworkDestinationIpV6Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput">NetworkDestinationPortInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput">NetworkDirectionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput">NetworkProtocolInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput">NetworkSourceDomainInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input">NetworkSourceIpV4Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input">NetworkSourceIpV6Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput">NetworkSourceMacInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput">NetworkSourcePortInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput">NoteTextInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput">NoteUpdatedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput">NoteUpdatedByInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput">ProcessLaunchedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput">ProcessNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput">ProcessParentPidInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput">ProcessPathInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput">ProcessPidInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput">ProcessTerminatedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput">ProductArnInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput">ProductFieldsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput">ProductNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput">RecommendationTextInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput">RecordStateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput">RegionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput">RelatedFindingsIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput">RelatedFindingsProductArnInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput">ResourceApplicationArnInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput">ResourceApplicationNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput">ResourceAwsEc2InstanceIamInstanceProfileArnInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput">ResourceAwsEc2InstanceImageIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput">ResourceAwsEc2InstanceIpV4AddressesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput">ResourceAwsEc2InstanceIpV6AddressesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput">ResourceAwsEc2InstanceKeyNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput">ResourceAwsEc2InstanceLaunchedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput">ResourceAwsEc2InstanceSubnetIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput">ResourceAwsEc2InstanceTypeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput">ResourceAwsEc2InstanceVpcIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput">ResourceAwsIamAccessKeyCreatedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput">ResourceAwsIamAccessKeyPrincipalNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput">ResourceAwsIamAccessKeyStatusInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput">ResourceAwsIamAccessKeyUserNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput">ResourceAwsIamUserUserNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput">ResourceAwsS3BucketOwnerIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput">ResourceAwsS3BucketOwnerNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput">ResourceContainerImageIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput">ResourceContainerImageNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput">ResourceContainerLaunchedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput">ResourceContainerNameInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput">ResourceDetailsOtherInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput">ResourceIdInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput">ResourcePartitionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput">ResourceRegionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput">ResourceTagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput">ResourceTypeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput">SampleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput">SeverityLabelInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput">SeverityNormalizedInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput">SeverityProductInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput">SourceUrlInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput">ThreatIntelIndicatorCategoryInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput">ThreatIntelIndicatorLastObservedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput">ThreatIntelIndicatorSourceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput">ThreatIntelIndicatorSourceUrlInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput">ThreatIntelIndicatorTypeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput">ThreatIntelIndicatorValueInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput">TitleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput">TypeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput">UpdatedAtInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput">UserDefinedFieldsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput">VerificationStateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput">VulnerabilitiesExploitAvailableInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput">VulnerabilitiesFixAvailableInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput">WorkflowStateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput">WorkflowStatusInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AwsAccountId`<sup>Required</sup> <a name="AwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```csharp
public SecurityhubInsightFiltersIdList AwsAccountId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `AwsAccountName`<sup>Required</sup> <a name="AwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```csharp
public SecurityhubInsightFiltersIdList AwsAccountName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `CompanyName`<sup>Required</sup> <a name="CompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName"></a>

```csharp
public SecurityhubInsightFiltersIdList CompanyName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceAssociatedStandardsId`<sup>Required</sup> <a name="ComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```csharp
public SecurityhubInsightFiltersIdList ComplianceAssociatedStandardsId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlId`<sup>Required</sup> <a name="ComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```csharp
public SecurityhubInsightFiltersIdList ComplianceSecurityControlId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersName`<sup>Required</sup> <a name="ComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```csharp
public SecurityhubInsightFiltersIdList ComplianceSecurityControlParametersName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersValue`<sup>Required</sup> <a name="ComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```csharp
public SecurityhubInsightFiltersIdList ComplianceSecurityControlParametersValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceStatus`<sup>Required</sup> <a name="ComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```csharp
public SecurityhubInsightFiltersIdList ComplianceStatus { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Confidence`<sup>Required</sup> <a name="Confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList Confidence { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList CreatedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `Criticality`<sup>Required</sup> <a name="Criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList Criticality { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description"></a>

```csharp
public SecurityhubInsightFiltersIdList Description { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsConfidence`<sup>Required</sup> <a name="FindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList FindingProviderFieldsConfidence { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsCriticality`<sup>Required</sup> <a name="FindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList FindingProviderFieldsCriticality { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```csharp
public SecurityhubInsightFiltersIdList FindingProviderFieldsRelatedFindingsId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```csharp
public SecurityhubInsightFiltersIdList FindingProviderFieldsRelatedFindingsProductArn { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="FindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```csharp
public SecurityhubInsightFiltersIdList FindingProviderFieldsSeverityLabel { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="FindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```csharp
public SecurityhubInsightFiltersIdList FindingProviderFieldsSeverityOriginal { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsTypes`<sup>Required</sup> <a name="FindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```csharp
public SecurityhubInsightFiltersIdList FindingProviderFieldsTypes { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FirstObservedAt`<sup>Required</sup> <a name="FirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList FirstObservedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `GeneratorId`<sup>Required</sup> <a name="GeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```csharp
public SecurityhubInsightFiltersIdList GeneratorId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id"></a>

```csharp
public SecurityhubInsightFiltersIdList Id { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Keyword`<sup>Required</sup> <a name="Keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword"></a>

```csharp
public SecurityhubInsightFiltersKeywordList Keyword { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a>

---

##### `LastObservedAt`<sup>Required</sup> <a name="LastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList LastObservedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `MalwareName`<sup>Required</sup> <a name="MalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```csharp
public SecurityhubInsightFiltersIdList MalwareName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwarePath`<sup>Required</sup> <a name="MalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```csharp
public SecurityhubInsightFiltersIdList MalwarePath { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwareState`<sup>Required</sup> <a name="MalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```csharp
public SecurityhubInsightFiltersIdList MalwareState { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwareType`<sup>Required</sup> <a name="MalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```csharp
public SecurityhubInsightFiltersIdList MalwareType { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationDomain`<sup>Required</sup> <a name="NetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```csharp
public SecurityhubInsightFiltersIdList NetworkDestinationDomain { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationIpV4`<sup>Required</sup> <a name="NetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List NetworkDestinationIpV4 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationIpV6`<sup>Required</sup> <a name="NetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List NetworkDestinationIpV6 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationPort`<sup>Required</sup> <a name="NetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList NetworkDestinationPort { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `NetworkDirection`<sup>Required</sup> <a name="NetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```csharp
public SecurityhubInsightFiltersIdList NetworkDirection { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkProtocol`<sup>Required</sup> <a name="NetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```csharp
public SecurityhubInsightFiltersIdList NetworkProtocol { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceDomain`<sup>Required</sup> <a name="NetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```csharp
public SecurityhubInsightFiltersIdList NetworkSourceDomain { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceIpV4`<sup>Required</sup> <a name="NetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List NetworkSourceIpV4 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceIpV6`<sup>Required</sup> <a name="NetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List NetworkSourceIpV6 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceMac`<sup>Required</sup> <a name="NetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```csharp
public SecurityhubInsightFiltersIdList NetworkSourceMac { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourcePort`<sup>Required</sup> <a name="NetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList NetworkSourcePort { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `NoteText`<sup>Required</sup> <a name="NoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText"></a>

```csharp
public SecurityhubInsightFiltersIdList NoteText { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NoteUpdatedAt`<sup>Required</sup> <a name="NoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList NoteUpdatedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `NoteUpdatedBy`<sup>Required</sup> <a name="NoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```csharp
public SecurityhubInsightFiltersIdList NoteUpdatedBy { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessLaunchedAt`<sup>Required</sup> <a name="ProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ProcessLaunchedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProcessName`<sup>Required</sup> <a name="ProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName"></a>

```csharp
public SecurityhubInsightFiltersIdList ProcessName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessParentPid`<sup>Required</sup> <a name="ProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList ProcessParentPid { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessPath`<sup>Required</sup> <a name="ProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath"></a>

```csharp
public SecurityhubInsightFiltersIdList ProcessPath { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessPid`<sup>Required</sup> <a name="ProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList ProcessPid { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessTerminatedAt`<sup>Required</sup> <a name="ProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ProcessTerminatedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProductArn`<sup>Required</sup> <a name="ProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn"></a>

```csharp
public SecurityhubInsightFiltersIdList ProductArn { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProductFields`<sup>Required</sup> <a name="ProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields"></a>

```csharp
public SecurityhubInsightFiltersResourceTagsList ProductFields { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ProductName`<sup>Required</sup> <a name="ProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName"></a>

```csharp
public SecurityhubInsightFiltersIdList ProductName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RecommendationText`<sup>Required</sup> <a name="RecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```csharp
public SecurityhubInsightFiltersIdList RecommendationText { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RecordState`<sup>Required</sup> <a name="RecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState"></a>

```csharp
public SecurityhubInsightFiltersIdList RecordState { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region"></a>

```csharp
public SecurityhubInsightFiltersIdList Region { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsId`<sup>Required</sup> <a name="RelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```csharp
public SecurityhubInsightFiltersIdList RelatedFindingsId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsProductArn`<sup>Required</sup> <a name="RelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```csharp
public SecurityhubInsightFiltersIdList RelatedFindingsProductArn { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationArn`<sup>Required</sup> <a name="ResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceApplicationArn { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationName`<sup>Required</sup> <a name="ResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceApplicationName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceIamInstanceProfileArn { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceImageId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIpV4Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List ResourceAwsEc2InstanceIpV4Addresses { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceIpV6Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```csharp
public SecurityhubInsightFiltersNetworkSourceIpV4List ResourceAwsEc2InstanceIpV6Addresses { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="ResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceKeyName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="ResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ResourceAwsEc2InstanceLaunchedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceSubnetId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceType`<sup>Required</sup> <a name="ResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceType { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsEc2InstanceVpcId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ResourceAwsIamAccessKeyCreatedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsIamAccessKeyPrincipalName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsIamAccessKeyPrincipalName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsIamAccessKeyStatus { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsIamAccessKeyUserName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamUserUserName`<sup>Required</sup> <a name="ResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsIamUserUserName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsS3BucketOwnerId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceAwsS3BucketOwnerName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageId`<sup>Required</sup> <a name="ResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceContainerImageId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageName`<sup>Required</sup> <a name="ResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceContainerImageName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerLaunchedAt`<sup>Required</sup> <a name="ResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ResourceContainerLaunchedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceContainerName`<sup>Required</sup> <a name="ResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceContainerName { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceDetailsOther`<sup>Required</sup> <a name="ResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```csharp
public SecurityhubInsightFiltersResourceTagsList ResourceDetailsOther { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceId`<sup>Required</sup> <a name="ResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceId { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourcePartition`<sup>Required</sup> <a name="ResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourcePartition { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceRegion`<sup>Required</sup> <a name="ResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceRegion { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceTags`<sup>Required</sup> <a name="ResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```csharp
public SecurityhubInsightFiltersResourceTagsList ResourceTags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceType`<sup>Required</sup> <a name="ResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```csharp
public SecurityhubInsightFiltersIdList ResourceType { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Sample`<sup>Required</sup> <a name="Sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample"></a>

```csharp
public SecurityhubInsightFiltersSampleList Sample { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a>

---

##### `SeverityLabel`<sup>Required</sup> <a name="SeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```csharp
public SecurityhubInsightFiltersIdList SeverityLabel { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `SeverityNormalized`<sup>Required</sup> <a name="SeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList SeverityNormalized { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `SeverityProduct`<sup>Required</sup> <a name="SeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct"></a>

```csharp
public SecurityhubInsightFiltersConfidenceList SeverityProduct { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `SourceUrl`<sup>Required</sup> <a name="SourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```csharp
public SecurityhubInsightFiltersIdList SourceUrl { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorCategory`<sup>Required</sup> <a name="ThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```csharp
public SecurityhubInsightFiltersIdList ThreatIntelIndicatorCategory { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="ThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList ThreatIntelIndicatorLastObservedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ThreatIntelIndicatorSource`<sup>Required</sup> <a name="ThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```csharp
public SecurityhubInsightFiltersIdList ThreatIntelIndicatorSource { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="ThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```csharp
public SecurityhubInsightFiltersIdList ThreatIntelIndicatorSourceUrl { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorType`<sup>Required</sup> <a name="ThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```csharp
public SecurityhubInsightFiltersIdList ThreatIntelIndicatorType { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorValue`<sup>Required</sup> <a name="ThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```csharp
public SecurityhubInsightFiltersIdList ThreatIntelIndicatorValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Title`<sup>Required</sup> <a name="Title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title"></a>

```csharp
public SecurityhubInsightFiltersIdList Title { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type"></a>

```csharp
public SecurityhubInsightFiltersIdList Type { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```csharp
public SecurityhubInsightFiltersCreatedAtList UpdatedAt { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `UserDefinedFields`<sup>Required</sup> <a name="UserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields"></a>

```csharp
public SecurityhubInsightFiltersResourceTagsList UserDefinedFields { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `VerificationState`<sup>Required</sup> <a name="VerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```csharp
public SecurityhubInsightFiltersIdList VerificationState { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesExploitAvailable`<sup>Required</sup> <a name="VulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable"></a>

```csharp
public SecurityhubInsightFiltersIdList VulnerabilitiesExploitAvailable { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesFixAvailable`<sup>Required</sup> <a name="VulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable"></a>

```csharp
public SecurityhubInsightFiltersIdList VulnerabilitiesFixAvailable { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `WorkflowState`<sup>Required</sup> <a name="WorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState"></a>

```csharp
public SecurityhubInsightFiltersIdList WorkflowState { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `WorkflowStatus`<sup>Required</sup> <a name="WorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```csharp
public SecurityhubInsightFiltersIdList WorkflowStatus { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `AwsAccountIdInput`<sup>Optional</sup> <a name="AwsAccountIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersAwsAccountId[] AwsAccountIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

---

##### `AwsAccountNameInput`<sup>Optional</sup> <a name="AwsAccountNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersAwsAccountName[] AwsAccountNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

---

##### `CompanyNameInput`<sup>Optional</sup> <a name="CompanyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCompanyName[] CompanyNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

---

##### `ComplianceAssociatedStandardsIdInput`<sup>Optional</sup> <a name="ComplianceAssociatedStandardsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceAssociatedStandardsId[] ComplianceAssociatedStandardsIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

---

##### `ComplianceSecurityControlIdInput`<sup>Optional</sup> <a name="ComplianceSecurityControlIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlId[] ComplianceSecurityControlIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

---

##### `ComplianceSecurityControlParametersNameInput`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersName[] ComplianceSecurityControlParametersNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

---

##### `ComplianceSecurityControlParametersValueInput`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceSecurityControlParametersValue[] ComplianceSecurityControlParametersValueInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

---

##### `ComplianceStatusInput`<sup>Optional</sup> <a name="ComplianceStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersComplianceStatus[] ComplianceStatusInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

---

##### `ConfidenceInput`<sup>Optional</sup> <a name="ConfidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersConfidence[] ConfidenceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---

##### `CreatedAtInput`<sup>Optional</sup> <a name="CreatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCreatedAt[] CreatedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---

##### `CriticalityInput`<sup>Optional</sup> <a name="CriticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersCriticality[] CriticalityInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersDescription[] DescriptionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

---

##### `FindingProviderFieldsConfidenceInput`<sup>Optional</sup> <a name="FindingProviderFieldsConfidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsConfidence[] FindingProviderFieldsConfidenceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

---

##### `FindingProviderFieldsCriticalityInput`<sup>Optional</sup> <a name="FindingProviderFieldsCriticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsCriticality[] FindingProviderFieldsCriticalityInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

---

##### `FindingProviderFieldsRelatedFindingsIdInput`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[] FindingProviderFieldsRelatedFindingsIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

---

##### `FindingProviderFieldsRelatedFindingsProductArnInput`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[] FindingProviderFieldsRelatedFindingsProductArnInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

---

##### `FindingProviderFieldsSeverityLabelInput`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[] FindingProviderFieldsSeverityLabelInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

---

##### `FindingProviderFieldsSeverityOriginalInput`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityOriginalInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[] FindingProviderFieldsSeverityOriginalInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

---

##### `FindingProviderFieldsTypesInput`<sup>Optional</sup> <a name="FindingProviderFieldsTypesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFindingProviderFieldsTypes[] FindingProviderFieldsTypesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

---

##### `FirstObservedAtInput`<sup>Optional</sup> <a name="FirstObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersFirstObservedAt[] FirstObservedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

---

##### `GeneratorIdInput`<sup>Optional</sup> <a name="GeneratorIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersGeneratorId[] GeneratorIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersId[] IdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---

##### `KeywordInput`<sup>Optional</sup> <a name="KeywordInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersKeyword[] KeywordInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---

##### `LastObservedAtInput`<sup>Optional</sup> <a name="LastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersLastObservedAt[] LastObservedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

---

##### `MalwareNameInput`<sup>Optional</sup> <a name="MalwareNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareName[] MalwareNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

---

##### `MalwarePathInput`<sup>Optional</sup> <a name="MalwarePathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwarePath[] MalwarePathInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

---

##### `MalwareStateInput`<sup>Optional</sup> <a name="MalwareStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareState[] MalwareStateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

---

##### `MalwareTypeInput`<sup>Optional</sup> <a name="MalwareTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersMalwareType[] MalwareTypeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

---

##### `NetworkDestinationDomainInput`<sup>Optional</sup> <a name="NetworkDestinationDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationDomain[] NetworkDestinationDomainInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

---

##### `NetworkDestinationIpV4Input`<sup>Optional</sup> <a name="NetworkDestinationIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV4[] NetworkDestinationIpV4Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

---

##### `NetworkDestinationIpV6Input`<sup>Optional</sup> <a name="NetworkDestinationIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationIpV6[] NetworkDestinationIpV6Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

---

##### `NetworkDestinationPortInput`<sup>Optional</sup> <a name="NetworkDestinationPortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDestinationPort[] NetworkDestinationPortInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

---

##### `NetworkDirectionInput`<sup>Optional</sup> <a name="NetworkDirectionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkDirection[] NetworkDirectionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

---

##### `NetworkProtocolInput`<sup>Optional</sup> <a name="NetworkProtocolInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkProtocol[] NetworkProtocolInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

---

##### `NetworkSourceDomainInput`<sup>Optional</sup> <a name="NetworkSourceDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceDomain[] NetworkSourceDomainInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

---

##### `NetworkSourceIpV4Input`<sup>Optional</sup> <a name="NetworkSourceIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV4[] NetworkSourceIpV4Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---

##### `NetworkSourceIpV6Input`<sup>Optional</sup> <a name="NetworkSourceIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpV6[] NetworkSourceIpV6Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

---

##### `NetworkSourceMacInput`<sup>Optional</sup> <a name="NetworkSourceMacInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourceMac[] NetworkSourceMacInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

---

##### `NetworkSourcePortInput`<sup>Optional</sup> <a name="NetworkSourcePortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNetworkSourcePort[] NetworkSourcePortInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

---

##### `NoteTextInput`<sup>Optional</sup> <a name="NoteTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteText[] NoteTextInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

---

##### `NoteUpdatedAtInput`<sup>Optional</sup> <a name="NoteUpdatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteUpdatedAt[] NoteUpdatedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

---

##### `NoteUpdatedByInput`<sup>Optional</sup> <a name="NoteUpdatedByInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersNoteUpdatedBy[] NoteUpdatedByInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

---

##### `ProcessLaunchedAtInput`<sup>Optional</sup> <a name="ProcessLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessLaunchedAt[] ProcessLaunchedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

---

##### `ProcessNameInput`<sup>Optional</sup> <a name="ProcessNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessName[] ProcessNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

---

##### `ProcessParentPidInput`<sup>Optional</sup> <a name="ProcessParentPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessParentPid[] ProcessParentPidInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

---

##### `ProcessPathInput`<sup>Optional</sup> <a name="ProcessPathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessPath[] ProcessPathInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

---

##### `ProcessPidInput`<sup>Optional</sup> <a name="ProcessPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessPid[] ProcessPidInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

---

##### `ProcessTerminatedAtInput`<sup>Optional</sup> <a name="ProcessTerminatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProcessTerminatedAt[] ProcessTerminatedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

---

##### `ProductArnInput`<sup>Optional</sup> <a name="ProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductArn[] ProductArnInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

---

##### `ProductFieldsInput`<sup>Optional</sup> <a name="ProductFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductFields[] ProductFieldsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

---

##### `ProductNameInput`<sup>Optional</sup> <a name="ProductNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersProductName[] ProductNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

---

##### `RecommendationTextInput`<sup>Optional</sup> <a name="RecommendationTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRecommendationText[] RecommendationTextInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

---

##### `RecordStateInput`<sup>Optional</sup> <a name="RecordStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRecordState[] RecordStateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRegion[] RegionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

---

##### `RelatedFindingsIdInput`<sup>Optional</sup> <a name="RelatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRelatedFindingsId[] RelatedFindingsIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

---

##### `RelatedFindingsProductArnInput`<sup>Optional</sup> <a name="RelatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersRelatedFindingsProductArn[] RelatedFindingsProductArnInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

---

##### `ResourceApplicationArnInput`<sup>Optional</sup> <a name="ResourceApplicationArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceApplicationArn[] ResourceApplicationArnInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

---

##### `ResourceApplicationNameInput`<sup>Optional</sup> <a name="ResourceApplicationNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceApplicationName[] ResourceApplicationNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArnInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[] ResourceAwsEc2InstanceIamInstanceProfileArnInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

---

##### `ResourceAwsEc2InstanceImageIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[] ResourceAwsEc2InstanceImageIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

---

##### `ResourceAwsEc2InstanceIpV4AddressesInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV4AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[] ResourceAwsEc2InstanceIpV4AddressesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

---

##### `ResourceAwsEc2InstanceIpV6AddressesInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV6AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[] ResourceAwsEc2InstanceIpV6AddressesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

---

##### `ResourceAwsEc2InstanceKeyNameInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceKeyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[] ResourceAwsEc2InstanceKeyNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

---

##### `ResourceAwsEc2InstanceLaunchedAtInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[] ResourceAwsEc2InstanceLaunchedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

---

##### `ResourceAwsEc2InstanceSubnetIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceSubnetIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[] ResourceAwsEc2InstanceSubnetIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

---

##### `ResourceAwsEc2InstanceTypeInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceType[] ResourceAwsEc2InstanceTypeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

---

##### `ResourceAwsEc2InstanceVpcIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceVpcIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[] ResourceAwsEc2InstanceVpcIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

---

##### `ResourceAwsIamAccessKeyCreatedAtInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyCreatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[] ResourceAwsIamAccessKeyCreatedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

---

##### `ResourceAwsIamAccessKeyPrincipalNameInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyPrincipalNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[] ResourceAwsIamAccessKeyPrincipalNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

---

##### `ResourceAwsIamAccessKeyStatusInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[] ResourceAwsIamAccessKeyStatusInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

---

##### `ResourceAwsIamAccessKeyUserNameInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[] ResourceAwsIamAccessKeyUserNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

---

##### `ResourceAwsIamUserUserNameInput`<sup>Optional</sup> <a name="ResourceAwsIamUserUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsIamUserUserName[] ResourceAwsIamUserUserNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

---

##### `ResourceAwsS3BucketOwnerIdInput`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[] ResourceAwsS3BucketOwnerIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

---

##### `ResourceAwsS3BucketOwnerNameInput`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[] ResourceAwsS3BucketOwnerNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

---

##### `ResourceContainerImageIdInput`<sup>Optional</sup> <a name="ResourceContainerImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerImageId[] ResourceContainerImageIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

---

##### `ResourceContainerImageNameInput`<sup>Optional</sup> <a name="ResourceContainerImageNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerImageName[] ResourceContainerImageNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

---

##### `ResourceContainerLaunchedAtInput`<sup>Optional</sup> <a name="ResourceContainerLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerLaunchedAt[] ResourceContainerLaunchedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

---

##### `ResourceContainerNameInput`<sup>Optional</sup> <a name="ResourceContainerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceContainerName[] ResourceContainerNameInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

---

##### `ResourceDetailsOtherInput`<sup>Optional</sup> <a name="ResourceDetailsOtherInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceDetailsOther[] ResourceDetailsOtherInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

---

##### `ResourceIdInput`<sup>Optional</sup> <a name="ResourceIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceId[] ResourceIdInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

---

##### `ResourcePartitionInput`<sup>Optional</sup> <a name="ResourcePartitionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourcePartition[] ResourcePartitionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

---

##### `ResourceRegionInput`<sup>Optional</sup> <a name="ResourceRegionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceRegion[] ResourceRegionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

---

##### `ResourceTagsInput`<sup>Optional</sup> <a name="ResourceTagsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceTags[] ResourceTagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---

##### `ResourceTypeInput`<sup>Optional</sup> <a name="ResourceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceType[] ResourceTypeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

---

##### `SampleInput`<sup>Optional</sup> <a name="SampleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSample[] SampleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---

##### `SeverityLabelInput`<sup>Optional</sup> <a name="SeverityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityLabel[] SeverityLabelInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

---

##### `SeverityNormalizedInput`<sup>Optional</sup> <a name="SeverityNormalizedInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityNormalized[] SeverityNormalizedInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

---

##### `SeverityProductInput`<sup>Optional</sup> <a name="SeverityProductInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSeverityProduct[] SeverityProductInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

---

##### `SourceUrlInput`<sup>Optional</sup> <a name="SourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSourceUrl[] SourceUrlInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

---

##### `ThreatIntelIndicatorCategoryInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorCategoryInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorCategory[] ThreatIntelIndicatorCategoryInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

---

##### `ThreatIntelIndicatorLastObservedAtInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorLastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[] ThreatIntelIndicatorLastObservedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

---

##### `ThreatIntelIndicatorSourceInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSource[] ThreatIntelIndicatorSourceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

---

##### `ThreatIntelIndicatorSourceUrlInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[] ThreatIntelIndicatorSourceUrlInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

---

##### `ThreatIntelIndicatorTypeInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorType[] ThreatIntelIndicatorTypeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

---

##### `ThreatIntelIndicatorValueInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersThreatIntelIndicatorValue[] ThreatIntelIndicatorValueInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

---

##### `TitleInput`<sup>Optional</sup> <a name="TitleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersTitle[] TitleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersType[] TypeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

---

##### `UpdatedAtInput`<sup>Optional</sup> <a name="UpdatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersUpdatedAt[] UpdatedAtInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

---

##### `UserDefinedFieldsInput`<sup>Optional</sup> <a name="UserDefinedFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersUserDefinedFields[] UserDefinedFieldsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

---

##### `VerificationStateInput`<sup>Optional</sup> <a name="VerificationStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVerificationState[] VerificationStateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

---

##### `VulnerabilitiesExploitAvailableInput`<sup>Optional</sup> <a name="VulnerabilitiesExploitAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[] VulnerabilitiesExploitAvailableInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

---

##### `VulnerabilitiesFixAvailableInput`<sup>Optional</sup> <a name="VulnerabilitiesFixAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersVulnerabilitiesFixAvailable[] VulnerabilitiesFixAvailableInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

---

##### `WorkflowStateInput`<sup>Optional</sup> <a name="WorkflowStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersWorkflowState[] WorkflowStateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

---

##### `WorkflowStatusInput`<sup>Optional</sup> <a name="WorkflowStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersWorkflowStatus[] WorkflowStatusInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFilters InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---


### SecurityhubInsightFiltersResourceTagsList <a name="SecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get"></a>

```csharp
private SecurityhubInsightFiltersResourceTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceTags[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---


### SecurityhubInsightFiltersResourceTagsOutputReference <a name="SecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersResourceTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison">ResetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComparison` <a name="ResetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison"></a>

```csharp
private void ResetComparison()
```

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput">ComparisonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">Comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ComparisonInput`<sup>Optional</sup> <a name="ComparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput"></a>

```csharp
public string ComparisonInput { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```csharp
public string Comparison { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersResourceTags InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>

---


### SecurityhubInsightFiltersSampleList <a name="SecurityhubInsightFiltersSampleList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSampleList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get"></a>

```csharp
private SecurityhubInsightFiltersSampleOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSample[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---


### SecurityhubInsightFiltersSampleOutputReference <a name="SecurityhubInsightFiltersSampleOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new SecurityhubInsightFiltersSampleOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput">ValueInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value">Value</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput"></a>

```csharp
public bool|IResolvable ValueInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value"></a>

```csharp
public bool|IResolvable Value { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue"></a>

```csharp
public IResolvable|SecurityhubInsightFiltersSample InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>

---



