# `dataAwsccAmplifygen3IntegrationConfiguration` Submodule <a name="`dataAwsccAmplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3IntegrationConfiguration <a name="DataAwsccAmplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfiguration(Construct Scope, string Id, DataAwsccAmplifygen3IntegrationConfigurationConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig">DataAwsccAmplifygen3IntegrationConfigurationConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig">DataAwsccAmplifygen3IntegrationConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3IntegrationConfiguration.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3IntegrationConfiguration.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3IntegrationConfiguration.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

DataAwsccAmplifygen3IntegrationConfiguration.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccAmplifygen3IntegrationConfiguration to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccAmplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn">IntegrationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName">IntegrationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId">IntegrationTypeId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration">ResourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id">Id</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList EnvironmentVariables { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `IntegrationArn`<sup>Required</sup> <a name="IntegrationArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn"></a>

```csharp
public string IntegrationArn { get; }
```

- *Type:* string

---

##### `IntegrationName`<sup>Required</sup> <a name="IntegrationName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName"></a>

```csharp
public string IntegrationName { get; }
```

- *Type:* string

---

##### `IntegrationTypeId`<sup>Required</sup> <a name="IntegrationTypeId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```csharp
public string IntegrationTypeId { get; }
```

- *Type:* string

---

##### `ResourceConfiguration`<sup>Required</sup> <a name="ResourceConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference ResourceConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationTagsList Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3IntegrationConfigurationConfig <a name="DataAwsccAmplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationConfig {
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id">Id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#id | DataAwsccAmplifygen3IntegrationConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 {

};
```


### DataAwsccAmplifygen3IntegrationConfigurationTags <a name="DataAwsccAmplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationTags {

};
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```csharp
private DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">KeyOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `KeyOverride`<sup>Required</sup> <a name="KeyOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```csharp
public string KeyOverride { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">ModelId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">RegionName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ModelId`<sup>Required</sup> <a name="ModelId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```csharp
public string ModelId { get; }
```

- *Type:* string

---

##### `RegionName`<sup>Required</sup> <a name="RegionName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```csharp
public string RegionName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">ResourceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ResourceArn`<sup>Required</sup> <a name="ResourceArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```csharp
public string ResourceArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">ClusterArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">DatabaseUser</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ClusterArn`<sup>Required</sup> <a name="ClusterArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```csharp
public string ClusterArn { get; }
```

- *Type:* string

---

##### `DatabaseUser`<sup>Required</sup> <a name="DatabaseUser" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```csharp
public string DatabaseUser { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">Bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">Dsql</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Bedrock`<sup>Required</sup> <a name="Bedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference Bedrock { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `Custom`<sup>Required</sup> <a name="Custom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference Custom { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `Dsql`<sup>Required</sup> <a name="Dsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference Dsql { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `S3`<sup>Required</sup> <a name="S3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference S3 { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">BucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```csharp
public string BucketArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsList <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationTagsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get"></a>

```csharp
private DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Awscc;

new DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```csharp
public DataAwsccAmplifygen3IntegrationConfigurationTags InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a>

---



