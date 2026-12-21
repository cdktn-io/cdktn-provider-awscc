# `dataAwsccAmplifygen3Environment` Submodule <a name="`dataAwsccAmplifygen3Environment` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3Environment <a name="DataAwsccAmplifygen3Environment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3Environment(Construct Scope, string Id, DataAwsccAmplifygen3EnvironmentConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig">DataAwsccAmplifygen3EnvironmentConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig">DataAwsccAmplifygen3EnvironmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3Environment.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3Environment.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3Environment.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3Environment.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccAmplifygen3Environment to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccAmplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName">AppName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn">EnvironmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName">EnvironmentName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs">WafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id">Id</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName"></a>

```csharp
public string AppName { get; }
```

- *Type:* string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendOutputReference Backend { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `EnvironmentArn`<sup>Required</sup> <a name="EnvironmentArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn"></a>

```csharp
public string EnvironmentArn { get; }
```

- *Type:* string

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName"></a>

```csharp
public string EnvironmentName { get; }
```

- *Type:* string

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn"></a>

```csharp
public string EnvironmentRoleArn { get; }
```

- *Type:* string

---

##### `EnvironmentRolePermissionMode`<sup>Required</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode"></a>

```csharp
public string EnvironmentRolePermissionMode { get; }
```

- *Type:* string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList EnvironmentVariables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `GradualRolloutConfig`<sup>Required</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference GradualRolloutConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `NetworkConfig`<sup>Required</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference NetworkConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference SourceConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a>

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `WafLogConfigs`<sup>Required</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigsList WafLogConfigs { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebOutputReference Web { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3EnvironmentBackend <a name="DataAwsccAmplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackend {

};
```


### DataAwsccAmplifygen3EnvironmentBackendDatabase <a name="DataAwsccAmplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabase {

};
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig {

};
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {

};
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config {

};
```


### DataAwsccAmplifygen3EnvironmentConfig <a name="DataAwsccAmplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Id
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id">Id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#id DataAwsccAmplifygen3Environment#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3EnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentEnvironmentVariables {

};
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentGradualRolloutConfig {

};
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig {

};
```


### DataAwsccAmplifygen3EnvironmentNetworkConfig <a name="DataAwsccAmplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentNetworkConfig {

};
```


### DataAwsccAmplifygen3EnvironmentSourceConfig <a name="DataAwsccAmplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentSourceConfig {

};
```


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentSourceConfigGitSource {

};
```


### DataAwsccAmplifygen3EnvironmentTags <a name="DataAwsccAmplifygen3EnvironmentTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentTags {

};
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigs {

};
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig {

};
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config {

};
```


### DataAwsccAmplifygen3EnvironmentWeb <a name="DataAwsccAmplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWeb {

};
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfig {

};
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig {

};
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config {

};
```


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig {

};
```


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig {

};
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference CloudwatchLogsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference S3Config { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BackupRetentionDays`<sup>Required</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```csharp
public double BackupRetentionDays { get; }
```

- *Type:* double

---

##### `MaxBackendCapacityUnits`<sup>Required</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```csharp
public double MaxBackendCapacityUnits { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabase InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3EnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentBackendOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth">Auth</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Auth`<sup>Required</sup> <a name="Auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```csharp
public string Auth { get; }
```

- *Type:* string

---

##### `Database`<sup>Required</sup> <a name="Database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference Database { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `DatabaseLogConfig`<sup>Required</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference DatabaseLogConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentBackend InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a>

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```csharp
private DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">Comment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Comment`<sup>Required</sup> <a name="Comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```csharp
public string Comment { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentEnvironmentVariables InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `PresetConfig`<sup>Required</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference PresetConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentGradualRolloutConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">Preset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Preset`<sup>Required</sup> <a name="Preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```csharp
public string Preset { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BuildNetworkConnectorArn`<sup>Required</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```csharp
public string BuildNetworkConnectorArn { get; }
```

- *Type:* string

---

##### `ComputeNetworkConnectorArn`<sup>Required</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```csharp
public string ComputeNetworkConnectorArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentNetworkConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BranchMatchPatterns`<sup>Required</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```csharp
public string[] BranchMatchPatterns { get; }
```

- *Type:* string[]

---

##### `DeploymentTriggerEvents`<sup>Required</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```csharp
public string[] DeploymentTriggerEvents { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentSourceConfigGitSource InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `GitSource`<sup>Required</sup> <a name="GitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference GitSource { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentSourceConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3EnvironmentTagsList <a name="DataAwsccAmplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get"></a>

```csharp
private DataAwsccAmplifygen3EnvironmentTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentTagsOutputReference <a name="DataAwsccAmplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentTags InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get"></a>

```csharp
private DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference CloudwatchLogsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference S3Config { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigs InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">Scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```csharp
public string Scope { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```csharp
public string LogGroupArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference CloudwatchLogsConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference S3Config { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">RoutingMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `RoutingMode`<sup>Required</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```csharp
public string RoutingMode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccessLogConfig`<sup>Required</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference AccessLogConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `EnvironmentAliasConfig`<sup>Required</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference EnvironmentAliasConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `SkewProtectionConfig`<sup>Required</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference SkewProtectionConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWeb InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a>

---


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CookieMaxAgeSeconds`<sup>Required</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```csharp
public double CookieMaxAgeSeconds { get; }
```

- *Type:* double

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a>

---



